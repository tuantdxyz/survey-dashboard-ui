"use client"

import { Pie, PieChart } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { categoryDistribution } from "@/lib/dummy-data"

const chartConfig = {
  value: { label: "Surveys" },
  feedback: { label: "Customer Feedback", color: "var(--chart-1)" },
  product: { label: "Product Research", color: "var(--chart-2)" },
  employee: { label: "Employee Survey", color: "var(--chart-3)" },
  market: { label: "Market Study", color: "var(--chart-4)" },
  event: { label: "Event Feedback", color: "var(--chart-5)" },
} satisfies ChartConfig

export function CategoriesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Survey Categories</CardTitle>
        <CardDescription>Distribution across categories</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[280px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="category" />} />
            <Pie
              data={categoryDistribution}
              dataKey="value"
              nameKey="category"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={2}
              strokeWidth={2}
            />
            <ChartLegend
              content={<ChartLegendContent nameKey="category" />}
              className="flex-wrap gap-2 *:basis-1/3 *:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
