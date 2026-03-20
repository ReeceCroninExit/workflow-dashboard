import { Card, CardContent } from "@/components/ui/card";
import { Layers, CheckCircle2, Zap, ListTodo } from "lucide-react";

interface KPIData {
  totalSteps: number;
  completedSteps: number;
  overallProgress: number;
  activeInitiatives: number;
  totalInitiatives: number;
  doneTasks: number;
  totalTasks: number;
}

export function ExecKPICards({ data }: { data: KPIData }) {
  const cards = [
    {
      label: "Overall Progress",
      value: `${data.overallProgress}%`,
      sub: `${data.completedSteps} of ${data.totalSteps} steps complete`,
      icon: Layers,
      accent: "text-blue-600",
    },
    {
      label: "Active Initiatives",
      value: data.activeInitiatives,
      sub: `${data.totalInitiatives} total initiatives`,
      icon: Zap,
      accent: "text-emerald-600",
    },
    {
      label: "Steps Complete",
      value: data.completedSteps,
      sub: `${data.totalSteps - data.completedSteps} remaining`,
      icon: CheckCircle2,
      accent: "text-amber-600",
    },
    {
      label: "Tasks Done",
      value: `${data.totalTasks > 0 ? Math.round((data.doneTasks / data.totalTasks) * 100) : 0}%`,
      sub: `${data.doneTasks} of ${data.totalTasks} tasks`,
      icon: ListTodo,
      accent: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  {card.label}
                </p>
                <Icon className={`h-4 w-4 ${card.accent}`} />
              </div>
              <p className="text-2xl font-bold mt-2">{card.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
