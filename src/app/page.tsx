import { getExecStats } from "@/lib/queries";
import { ExecKPICards } from "@/components/dashboard/exec-kpi-cards";
import { BusinessLineProgress } from "@/components/dashboard/business-line-progress";
import { HorizonProgressChart } from "@/components/dashboard/horizon-progress-chart";
import { PriorityList } from "@/components/dashboard/priority-list";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const stats = getExecStats();

  const businessLineMap: Record<number, { name: string; slug: string }> = {};
  for (const bl of stats.businessLineProgress) {
    businessLineMap[bl.id] = { name: bl.name, slug: bl.slug };
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Transformation Overview
        </h1>
        <p className="text-muted-foreground mt-1">
          AI-powered operations transformation across all business lines
        </p>
      </div>

      <ExecKPICards data={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BusinessLineProgress data={stats.businessLineProgress} />
        <HorizonProgressChart data={stats.horizonProgress} />
      </div>

      <PriorityList
        initiatives={stats.initiatives}
        businessLineMap={businessLineMap}
      />
    </div>
  );
}
