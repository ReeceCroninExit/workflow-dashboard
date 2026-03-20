import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { tasks } from "@/db/schema";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { workflowStepId, title, description, status, priority, ownerId, dueDate } = body;

  if (!workflowStepId || !title) {
    return NextResponse.json({ error: "workflowStepId and title are required" }, { status: 400 });
  }

  const result = db
    .insert(tasks)
    .values({
      workflowStepId,
      title,
      description: description || null,
      status: status || "backlog",
      priority: priority || "medium",
      ownerId: ownerId || null,
      dueDate: dueDate || null,
    })
    .returning()
    .get();

  return NextResponse.json(result, { status: 201 });
}

export async function GET() {
  const allTasks = db.select().from(tasks).all();
  return NextResponse.json(allTasks);
}
