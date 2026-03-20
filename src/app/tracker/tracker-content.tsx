"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { KanbanBoard } from "@/components/tracker/kanban-board";
import { TimelineView } from "@/components/tracker/timeline-view";
import type { Initiative, BusinessLine } from "@/db/schema";

export function TrackerContent({
  initiatives,
  businessLines,
}: {
  initiatives: Initiative[];
  businessLines: BusinessLine[];
}) {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? initiatives
      : initiatives.filter((i) => {
          const bl = businessLines.find((b) => b.id === i.businessLineId);
          return bl?.slug === filter;
        });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Filter:</span>
        <div className="flex gap-1">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {businessLines.map((bl) => (
            <button
              key={bl.slug}
              onClick={() => setFilter(bl.slug)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                filter === bl.slug
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {bl.name}
            </button>
          ))}
        </div>
      </div>

      <Tabs defaultValue="kanban">
        <TabsList>
          <TabsTrigger value="kanban">Kanban</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="kanban" className="mt-4">
          <KanbanBoard initiatives={filtered} businessLines={businessLines} />
        </TabsContent>

        <TabsContent value="timeline" className="mt-4">
          <TimelineView initiatives={filtered} businessLines={businessLines} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
