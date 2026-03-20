import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// ─── Team Members ─────────────────────────────────────
export const teamMembers = sqliteTable("team_members", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  role: text("role").notNull(),
  avatarColor: text("avatar_color"),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Business Lines ───────────────────────────────────
export const businessLines = sqliteTable("business_lines", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  color: text("color"),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Horizons ─────────────────────────────────────────
export const horizons = sqliteTable("horizons", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  sortOrder: integer("sort_order").notNull().default(0),
  color: text("color"),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Workflow Steps ───────────────────────────────────
export const workflowSteps = sqliteTable("workflow_steps", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  businessLineId: integer("business_line_id").notNull().references(() => businessLines.id),
  horizonId: integer("horizon_id").notNull().references(() => horizons.id),
  name: text("name").notNull(),
  description: text("description"),
  painPoints: text("pain_points"),
  automationHighlights: text("automation_highlights"),
  status: text("status").notNull().default("not_started"),
  sortOrder: integer("sort_order").notNull().default(0),
  percentComplete: integer("percent_complete").notNull().default(0),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Tasks ────────────────────────────────────────────
export const tasks = sqliteTable("tasks", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  workflowStepId: integer("workflow_step_id").notNull().references(() => workflowSteps.id),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull().default("backlog"),
  priority: text("priority").notNull().default("medium"),
  ownerId: integer("owner_id").references(() => teamMembers.id),
  dueDate: text("due_date"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Initiatives ──────────────────────────────────────
export const initiatives = sqliteTable("initiatives", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description"),
  businessLineId: integer("business_line_id").references(() => businessLines.id),
  horizonId: integer("horizon_id").references(() => horizons.id),
  status: text("status").notNull().default("planned"),
  startDate: text("start_date"),
  targetDate: text("target_date"),
  percentComplete: integer("percent_complete").notNull().default(0),
  investmentArea: text("investment_area"),
  createdAt: text("created_at").$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").$defaultFn(() => new Date().toISOString()),
});

// ─── Type exports ─────────────────────────────────────
export type TeamMember = typeof teamMembers.$inferSelect;
export type BusinessLine = typeof businessLines.$inferSelect;
export type Horizon = typeof horizons.$inferSelect;
export type WorkflowStep = typeof workflowSteps.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type Initiative = typeof initiatives.$inferSelect;
