"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { HORIZON_COLORS } from "@/lib/constants";

interface HorizonData {
  id: number;
  name: string;
  slug: string;
  totalSteps: number;
  completedSteps: number;
  inProgressSteps: number;
}

export function HorizonProgressChart({ data }: { data: HorizonData[] }) {
  const chartData = data.map((h) => ({
    name: h.name,
    slug: h.slug,
    completed: h.completedSteps,
    inProgress: h.inProgressSteps,
    notStarted: h.totalSteps - h.completedSteps - h.inProgressSteps,
    total: h.totalSteps,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Horizon Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barGap={4}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="completed" name="Complete" stackId="a" radius={[0, 0, 0, 0]}>
              {chartData.map((entry) => (
                <Cell
                  key={entry.slug}
                  fill={HORIZON_COLORS[entry.slug] || "#6b7280"}
                />
              ))}
            </Bar>
            <Bar
              dataKey="inProgress"
              name="In Progress"
              stackId="a"
              fill="#93c5fd"
              radius={[0, 0, 0, 0]}
            />
            <Bar
              dataKey="notStarted"
              name="Not Started"
              stackId="a"
              fill="#e5e7eb"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
