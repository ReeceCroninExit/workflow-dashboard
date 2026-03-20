import { BUSINESS_LINE_COLORS } from "@/lib/constants";
import type { Initiative, BusinessLine } from "@/db/schema";

interface TimelineViewProps {
  initiatives: Initiative[];
  businessLines: BusinessLine[];
}

export function TimelineView({ initiatives, businessLines }: TimelineViewProps) {
  const blMap = Object.fromEntries(businessLines.map((bl) => [bl.id, bl]));

  // Use quarters for 2025-2026
  const quarters = [
    { label: "Q1 2025", start: "2025-01-01", end: "2025-03-31" },
    { label: "Q2 2025", start: "2025-04-01", end: "2025-06-30" },
    { label: "Q3 2025", start: "2025-07-01", end: "2025-09-30" },
    { label: "Q4 2025", start: "2025-10-01", end: "2025-12-31" },
    { label: "Q1 2026", start: "2026-01-01", end: "2026-03-31" },
    { label: "Q2 2026", start: "2026-04-01", end: "2026-06-30" },
  ];

  const timelineStart = new Date("2025-01-01").getTime();
  const timelineEnd = new Date("2026-06-30").getTime();
  const totalDuration = timelineEnd - timelineStart;

  const getPosition = (dateStr: string | null, fallback: string) => {
    const d = new Date(dateStr || fallback).getTime();
    return Math.max(0, Math.min(100, ((d - timelineStart) / totalDuration) * 100));
  };

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[700px]">
        {/* Quarter headers */}
        <div className="grid gap-0 mb-4" style={{ gridTemplateColumns: `200px repeat(${quarters.length}, 1fr)` }}>
          <div />
          {quarters.map((q) => (
            <div
              key={q.label}
              className="text-center text-xs font-medium text-muted-foreground py-2 border-l"
            >
              {q.label}
            </div>
          ))}
        </div>

        {/* Initiative bars */}
        {initiatives
          .filter((i) => i.status !== "complete")
          .map((init) => {
            const bl = init.businessLineId ? blMap[init.businessLineId] : null;
            const blColor = bl ? BUSINESS_LINE_COLORS[bl.slug] || "#6b7280" : "#6b7280";

            const left = getPosition(init.startDate, "2025-03-01");
            const right = getPosition(init.targetDate, "2025-06-30");
            const width = Math.max(right - left, 3);

            return (
              <div
                key={init.id}
                className="grid gap-0 mb-3 items-center"
                style={{ gridTemplateColumns: `200px 1fr` }}
              >
                <div className="text-xs font-medium truncate pr-3">
                  {init.name}
                </div>
                <div className="relative h-7 bg-muted/30 rounded">
                  {/* Quarter grid lines */}
                  {quarters.map((q, i) => (
                    <div
                      key={q.label}
                      className="absolute top-0 bottom-0 border-l border-muted"
                      style={{
                        left: `${(i / quarters.length) * 100}%`,
                      }}
                    />
                  ))}
                  <div
                    className="absolute top-1 bottom-1 rounded flex items-center px-2"
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                      backgroundColor: blColor,
                      opacity: 0.8,
                    }}
                  >
                    <span className="text-[10px] text-white font-medium truncate">
                      {init.percentComplete}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
