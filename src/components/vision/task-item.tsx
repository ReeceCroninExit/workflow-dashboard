"use client";

import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/shared/avatar";
import { PRIORITY_COLORS } from "@/lib/constants";
import type { Task, TeamMember } from "@/db/schema";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { useRouter } from "next/navigation";

export function TaskItem({
  task,
  owner,
}: {
  task: Task;
  owner?: TeamMember | null;
}) {
  const router = useRouter();

  const cycleStatus = async () => {
    const next =
      task.status === "backlog"
        ? "in_progress"
        : task.status === "in_progress"
          ? "done"
          : "backlog";

    await fetch(`/api/tasks/${task.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    router.refresh();
  };

  const StatusIcon =
    task.status === "done"
      ? CheckCircle2
      : task.status === "in_progress"
        ? Clock
        : Circle;

  return (
    <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg border hover:bg-accent/50 transition-colors group">
      <button onClick={cycleStatus} className="shrink-0">
        <StatusIcon
          className={cn(
            "h-4 w-4 transition-colors",
            task.status === "done"
              ? "text-emerald-500"
              : task.status === "in_progress"
                ? "text-blue-500"
                : "text-muted-foreground group-hover:text-foreground"
          )}
        />
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm",
            task.status === "done" && "line-through text-muted-foreground"
          )}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
            {task.description}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span
          className={cn(
            "text-[10px] font-medium px-1.5 py-0.5 rounded",
            PRIORITY_COLORS[task.priority] || "bg-neutral-100 text-neutral-500"
          )}
        >
          {task.priority}
        </span>
        {owner && <Avatar name={owner.name} color={owner.avatarColor} size="sm" />}
      </div>
    </div>
  );
}
