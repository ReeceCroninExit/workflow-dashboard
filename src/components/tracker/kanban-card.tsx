"use client";

import { cn } from "@/lib/utils";
import { PRIORITY_COLORS, BUSINESS_LINE_COLORS } from "@/lib/constants";
import { Avatar } from "@/components/shared/avatar";
import type { Initiative, BusinessLine, TeamMember } from "@/db/schema";

export function KanbanCard({
  initiative,
  businessLine,
}: {
  initiative: Initiative;
  businessLine?: BusinessLine | null;
}) {
  const blColor = businessLine
    ? BUSINESS_LINE_COLORS[businessLine.slug] || "#6b7280"
    : "#6b7280";

  return (
    <div className="rounded-lg border bg-card p-3 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-tight">{initiative.name}</p>
      </div>

      {initiative.description && (
        <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
          {initiative.description}
        </p>
      )}

      <div className="flex items-center gap-2 mt-3">
        {businessLine && (
          <span className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: blColor }}
            />
            {businessLine.name}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 mt-2">
        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${initiative.percentComplete}%`,
              backgroundColor: blColor,
            }}
          />
        </div>
        <span className="text-[10px] text-muted-foreground">
          {initiative.percentComplete}%
        </span>
      </div>

      {initiative.targetDate && (
        <p className="text-[10px] text-muted-foreground mt-1.5">
          Target: {initiative.targetDate}
        </p>
      )}
    </div>
  );
}
