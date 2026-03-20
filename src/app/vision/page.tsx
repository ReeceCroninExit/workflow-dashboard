import { getWorkflowStepsByGrid } from "@/lib/queries";
import { VisionGrid } from "@/components/vision/vision-grid";

export const dynamic = "force-dynamic";

export default function VisionPage() {
  const { grid, businessLines, horizons } = getWorkflowStepsByGrid();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Vision Map</h1>
        <p className="text-muted-foreground mt-1">
          3 business lines across 3 transformation horizons — click any step to
          drill down
        </p>
      </div>

      <VisionGrid
        grid={grid}
        businessLines={businessLines}
        horizons={horizons}
      />
    </div>
  );
}
