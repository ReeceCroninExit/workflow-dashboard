import { NextResponse } from "next/server";
import { getExecStats } from "@/lib/queries";

export async function GET() {
  const stats = getExecStats();
  return NextResponse.json(stats);
}
