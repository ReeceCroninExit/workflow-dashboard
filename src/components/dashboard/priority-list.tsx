import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { BUSINESS_LINE_COLORS } from "@/lib/constants";
import type { Initiative } from "@/db/schema";

interface BLMap {
  [id: number]: { name: string; slug: string };
}

export function PriorityList({
  initiatives,
  businessLineMap,
}: {
  initiatives: Initiative[];
  businessLineMap: BLMap;
}) {
  const active = initiatives
    .filter((i) => i.status === "active" || i.status === "planned")
    .sort((a, b) => {
      if (a.status === "active" && b.status !== "active") return -1;
      if (b.status === "active" && a.status !== "active") return 1;
      return 0;
    });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Priority Initiatives</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {active.map((init) => {
            const bl = init.businessLineId
              ? businessLineMap[init.businessLineId]
              : null;
            const color = bl
              ? BUSINESS_LINE_COLORS[bl.slug] || "#6b7280"
              : "#6b7280";

            return (
              <div
                key={init.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: color }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{init.name}</p>
                    <StatusBadge status={init.status} />
                  </div>
                  {init.description && (
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {init.description}
                    </p>
                  )}
                  <div className="flex items-center gap-3 mt-1.5">
                    {bl && (
                      <span className="text-xs text-muted-foreground">
                        {bl.name}
                      </span>
                    )}
                    {init.targetDate && (
                      <span className="text-xs text-muted-foreground">
                        Target: {init.targetDate}
                      </span>
                    )}
                    <div className="flex items-center gap-1 ml-auto">
                      <div className="h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${init.percentComplete}%`,
                            backgroundColor: color,
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {init.percentComplete}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
