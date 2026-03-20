"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressRing } from "@/components/shared/progress-ring";
import type { WorkflowStep } from "@/db/schema";

export function WorkflowStepCard({
  step,
  horizonSlug,
  color,
}: {
  step: WorkflowStep;
  horizonSlug: string;
  color: string;
}) {
  const isToday = horizonSlug === "today";
  const isTomorrow = horizonSlug === "tomorrow";
  const isDAT = horizonSlug === "day-after-tomorrow";

  return (
    <Link href={`/vision/${step.id}`}>
      <div
        className={cn(
          "rounded-lg border p-3 transition-all hover:shadow-md cursor-pointer group",
          isToday && "bg-muted/50 border-muted-foreground/20",
          isTomorrow && "bg-white border-l-2 shadow-sm",
          isDAT && "bg-white/50 border-dashed border-muted-foreground/20"
        )}
        style={isTomorrow ? { borderLeftColor: color } : undefined}
      >
        <div className="flex items-start justify-between gap-2">
          <p
            className={cn(
              "text-sm font-medium leading-tight group-hover:text-foreground transition-colors",
              isToday && "text-muted-foreground",
              isDAT && "text-muted-foreground"
            )}
          >
            {step.name}
          </p>
          {step.percentComplete > 0 && (
            <ProgressRing percent={step.percentComplete} size={32} strokeWidth={2.5} color={color} />
          )}
        </div>

        {step.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {step.description}
          </p>
        )}

        <div className="mt-2">
          <StatusBadge status={step.status} />
        </div>
      </div>
    </Link>
  );
}
