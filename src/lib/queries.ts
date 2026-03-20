import { db } from "@/db";
import {
  teamMembers,
  businessLines,
  horizons,
  workflowSteps,
  tasks,
  initiatives,
} from "@/db/schema";
import { eq, sql, asc, and } from "drizzle-orm";

// ─── Basic lookups ───────────────────────────────────────

export function getTeamMembers() {
  return db.select().from(teamMembers).all();
}

export function getBusinessLines() {
  return db.select().from(businessLines).orderBy(asc(businessLines.sortOrder)).all();
}

export function getHorizons() {
  return db.select().from(horizons).orderBy(asc(horizons.sortOrder)).all();
}

// ─── Workflow Steps ──────────────────────────────────────

export function getWorkflowSteps() {
  return db
    .select()
    .from(workflowSteps)
    .orderBy(asc(workflowSteps.sortOrder))
    .all();
}

export function getWorkflowStepsByGrid() {
  const steps = getWorkflowSteps();
  const blines = getBusinessLines();
  const hzns = getHorizons();

  const grid: Record<string, Record<string, typeof steps>> = {};
  for (const bl of blines) {
    grid[bl.id] = {};
    for (const h of hzns) {
      grid[bl.id][h.id] = steps.filter(
        (s) => s.businessLineId === bl.id && s.horizonId === h.id
      );
    }
  }
  return { grid, businessLines: blines, horizons: hzns };
}

export function getWorkflowStepById(id: number) {
  return db
    .select()
    .from(workflowSteps)
    .where(eq(workflowSteps.id, id))
    .get();
}

export function getWorkflowStepWithRelations(id: number) {
  const step = getWorkflowStepById(id);
  if (!step) return null;

  const bl = db
    .select()
    .from(businessLines)
    .where(eq(businessLines.id, step.businessLineId))
    .get();
  const horizon = db
    .select()
    .from(horizons)
    .where(eq(horizons.id, step.horizonId))
    .get();
  const stepTasks = db
    .select()
    .from(tasks)
    .where(eq(tasks.workflowStepId, id))
    .orderBy(asc(tasks.sortOrder))
    .all();
  const members = getTeamMembers();

  return { step, businessLine: bl, horizon, tasks: stepTasks, teamMembers: members };
}

// ─── Tasks ───────────────────────────────────────────────

export function getTasksByStepId(stepId: number) {
  return db
    .select()
    .from(tasks)
    .where(eq(tasks.workflowStepId, stepId))
    .orderBy(asc(tasks.sortOrder))
    .all();
}

export function getAllTasks() {
  return db.select().from(tasks).orderBy(asc(tasks.sortOrder)).all();
}

// ─── Initiatives ─────────────────────────────────────────

export function getInitiatives() {
  return db.select().from(initiatives).all();
}

export function getInitiativesByStatus(status: string) {
  return db
    .select()
    .from(initiatives)
    .where(eq(initiatives.status, status))
    .all();
}

// ─── Aggregate Stats ─────────────────────────────────────

export function getExecStats() {
  const allSteps = getWorkflowSteps();
  const allTasks = getAllTasks();
  const allInitiatives = getInitiatives();
  const blines = getBusinessLines();
  const hzns = getHorizons();

  // Overall progress
  const totalSteps = allSteps.length;
  const completedSteps = allSteps.filter((s) => s.status === "complete").length;
  const inProgressSteps = allSteps.filter((s) => s.status === "in_progress").length;

  // Task stats
  const totalTasks = allTasks.length;
  const doneTasks = allTasks.filter((t) => t.status === "done").length;
  const inProgressTasks = allTasks.filter((t) => t.status === "in_progress").length;

  // Initiative stats
  const activeInitiatives = allInitiatives.filter((i) => i.status === "active").length;
  const totalInitiatives = allInitiatives.length;

  // Per business line progress
  const businessLineProgress = blines.map((bl) => {
    const blSteps = allSteps.filter((s) => s.businessLineId === bl.id);
    const completed = blSteps.filter((s) => s.status === "complete").length;
    const inProg = blSteps.filter((s) => s.status === "in_progress").length;
    const total = blSteps.length;
    const avgPercent =
      total > 0
        ? Math.round(blSteps.reduce((sum, s) => sum + s.percentComplete, 0) / total)
        : 0;
    return {
      ...bl,
      totalSteps: total,
      completedSteps: completed,
      inProgressSteps: inProg,
      avgPercentComplete: avgPercent,
    };
  });

  // Per horizon progress
  const horizonProgress = hzns.map((h) => {
    const hSteps = allSteps.filter((s) => s.horizonId === h.id);
    const completed = hSteps.filter((s) => s.status === "complete").length;
    const inProg = hSteps.filter((s) => s.status === "in_progress").length;
    const total = hSteps.length;
    return {
      ...h,
      totalSteps: total,
      completedSteps: completed,
      inProgressSteps: inProg,
    };
  });

  return {
    totalSteps,
    completedSteps,
    inProgressSteps,
    overallProgress: totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0,
    totalTasks,
    doneTasks,
    inProgressTasks,
    activeInitiatives,
    totalInitiatives,
    businessLineProgress,
    horizonProgress,
    initiatives: allInitiatives,
  };
}
