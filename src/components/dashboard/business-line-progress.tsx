import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BUSINESS_LINE_COLORS } from "@/lib/constants";

interface BLProgress {
  id: number;
  name: string;
  slug: string;
  totalSteps: number;
  completedSteps: number;
  inProgressSteps: number;
  avgPercentComplete: number;
}

export function BusinessLineProgress({ data }: { data: BLProgress[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Business Line Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {data.map((bl) => {
          const color = BUSINESS_LINE_COLORS[bl.slug] || "#6b7280";
          const pct =
            bl.totalSteps > 0
              ? Math.round((bl.completedSteps / bl.totalSteps) * 100)
              : 0;

          return (
            <div key={bl.id}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-sm font-medium">{bl.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {bl.completedSteps}/{bl.totalSteps} steps
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: color,
                  }}
                />
              </div>
              <div className="flex gap-3 mt-1 text-xs text-muted-foreground">
                <span>{bl.completedSteps} complete</span>
                <span>{bl.inProgressSteps} in progress</span>
                <span>
                  {bl.totalSteps - bl.completedSteps - bl.inProgressSteps} not
                  started
                </span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
