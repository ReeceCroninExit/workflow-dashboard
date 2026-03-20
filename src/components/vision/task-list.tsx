import { TaskItem } from "./task-item";
import { TaskCreateForm } from "./task-create-form";
import type { Task, TeamMember } from "@/db/schema";

export function TaskList({
  tasks,
  teamMembers,
  stepId,
}: {
  tasks: Task[];
  teamMembers: TeamMember[];
  stepId: number;
}) {
  const memberMap = Object.fromEntries(teamMembers.map((m) => [m.id, m]));

  return (
    <div className="space-y-1.5">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          owner={task.ownerId ? memberMap[task.ownerId] : null}
        />
      ))}
      <TaskCreateForm stepId={stepId} />
    </div>
  );
}
