import { notFound } from "next/navigation";
import Link from "next/link";
import { getWorkflowStepWithRelations } from "@/lib/queries";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressRing } from "@/components/shared/progress-ring";
import { TaskList } from "@/components/vision/task-list";
import { BUSINESS_LINE_COLORS } from "@/lib/constants";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function StepDetailPage({
  params,
}: {
  params: Promise<{ stepId: string }>;
}) {
  const { stepId } = await params;
  const id = parseInt(stepId, 10);
  if (isNaN(id)) notFound();

  const data = getWorkflowStepWithRelations(id);
  if (!data) notFound();

  const { step, businessLine, horizon, tasks, teamMembers } = data;
  const blColor = businessLine
    ? BUSINESS_LINE_COLORS[businessLine.slug] || "#6b7280"
    : "#6b7280";

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <Link
        href="/vision"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Vision Map
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            {businessLine && (
              <span className="flex items-center gap-1.5 text-xs font-medium">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: blColor }}
                />
                {businessLine.name}
              </span>
            )}
            {horizon && (
              <span className="text-xs text-muted-foreground">
                {horizon.name}
              </span>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{step.name}</h1>
          {step.description && (
            <p className="text-muted-foreground mt-1">{step.description}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={step.status} />
          <ProgressRing
            percent={step.percentComplete}
            size={48}
            strokeWidth={3}
            color={blColor}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {step.painPoints && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-amber-700">
                Pain Points (Today)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {step.painPoints}
              </p>
            </CardContent>
          </Card>
        )}
        {step.automationHighlights && (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-emerald-700">
                Automation Highlights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-line">
                {step.automationHighlights}
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Tasks ({tasks.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <TaskList tasks={tasks} teamMembers={teamMembers} stepId={step.id} />
        </CardContent>
      </Card>
    </div>
  );
}
