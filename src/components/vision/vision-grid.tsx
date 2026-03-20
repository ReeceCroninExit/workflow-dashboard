import { WorkflowStepCard } from "./workflow-step-card";
import { BUSINESS_LINE_COLORS, HORIZON_COLORS } from "@/lib/constants";
import type { WorkflowStep, BusinessLine, Horizon } from "@/db/schema";

interface VisionGridProps {
  grid: Record<number, Record<number, WorkflowStep[]>>;
  businessLines: BusinessLine[];
  horizons: Horizon[];
}

export function VisionGrid({ grid, businessLines, horizons }: VisionGridProps) {
  return (
    <div className="overflow-x-auto pb-4">
      <div style={{ minWidth: "1100px" }}>
        {/* Horizon headers */}
        <div className="grid grid-cols-[160px_1fr_1fr_1fr] gap-3 mb-4">
          <div />
          {horizons.map((h) => (
            <div key={h.id} className="text-center">
              <div className="flex items-center justify-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: HORIZON_COLORS[h.slug] || "#6b7280" }}
                />
                <h3 className="text-sm font-semibold">{h.name}</h3>
              </div>
              {h.description && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {h.description}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Business line rows */}
        {businessLines.map((bl) => {
          const blColor = BUSINESS_LINE_COLORS[bl.slug] || "#6b7280";
          return (
            <div
              key={bl.id}
              className="grid grid-cols-[160px_1fr_1fr_1fr] gap-3 mb-6"
            >
              {/* Row label */}
              <div className="flex items-start pt-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: blColor }}
                    />
                    <h3 className="text-sm font-semibold">{bl.name}</h3>
                  </div>
                  {bl.description && (
                    <p className="text-xs text-muted-foreground mt-1 pl-5">
                      {bl.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Horizon columns */}
              {horizons.map((h) => {
                const steps = grid[bl.id]?.[h.id] || [];
                return (
                  <div key={h.id} className="space-y-2">
                    {steps.map((step) => (
                      <WorkflowStepCard
                        key={step.id}
                        step={step}
                        horizonSlug={h.slug}
                        color={blColor}
                      />
                    ))}
                    {steps.length === 0 && (
                      <div className="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground">
                        No steps defined
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
