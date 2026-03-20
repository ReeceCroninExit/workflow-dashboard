import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { workflowSteps } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const stepId = parseInt(id, 10);
  if (isNaN(stepId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const body = await request.json();
  const updates: Record<string, unknown> = {};

  if (body.status !== undefined) updates.status = body.status;
  if (body.percentComplete !== undefined) updates.percentComplete = body.percentComplete;
  updates.updatedAt = new Date().toISOString();

  const result = db
    .update(workflowSteps)
    .set(updates)
    .where(eq(workflowSteps.id, stepId))
    .returning()
    .get();

  if (!result) {
    return NextResponse.json({ error: "Step not found" }, { status: 404 });
  }

  return NextResponse.json(result);
}
