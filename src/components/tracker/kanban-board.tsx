import { KanbanCard } from "./kanban-card";
import type { Initiative, BusinessLine } from "@/db/schema";

interface KanbanBoardProps {
  initiatives: Initiative[];
  businessLines: BusinessLine[];
}

const columns = [
  { status: "planned", label: "Planned", emptyLabel: "No planned initiatives" },
  { status: "active", label: "Active", emptyLabel: "No active initiatives" },
  { status: "complete", label: "Complete", emptyLabel: "No completed initiatives" },
];

export function KanbanBoard({ initiatives, businessLines }: KanbanBoardProps) {
  const blMap = Object.fromEntries(businessLines.map((bl) => [bl.id, bl]));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((col) => {
        const items = initiatives.filter((i) => i.status === col.status);
        return (
          <div key={col.status}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">{col.label}</h3>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {items.length}
              </span>
            </div>
            <div className="space-y-3">
              {items.map((init) => (
                <KanbanCard
                  key={init.id}
                  initiative={init}
                  businessLine={
                    init.businessLineId ? blMap[init.businessLineId] : null
                  }
                />
              ))}
              {items.length === 0 && (
                <div className="rounded-lg border border-dashed p-6 text-center text-xs text-muted-foreground">
                  {col.emptyLabel}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
