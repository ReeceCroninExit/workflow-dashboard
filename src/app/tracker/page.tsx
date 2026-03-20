import { getInitiatives, getBusinessLines } from "@/lib/queries";
import { TrackerContent } from "./tracker-content";

export const dynamic = "force-dynamic";

export default function TrackerPage() {
  const initiatives = getInitiatives();
  const businessLines = getBusinessLines();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Project Tracker</h1>
        <p className="text-muted-foreground mt-1">
          Track transformation initiatives across business lines
        </p>
      </div>

      <TrackerContent
        initiatives={initiatives}
        businessLines={businessLines}
      />
    </div>
  );
}
