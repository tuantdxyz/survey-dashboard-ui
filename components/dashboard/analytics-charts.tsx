"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { monthlyResponses, ratingDistribution, completionFunnel } from "@/lib/dummy-data"

const monthlyConfig = {
  responses: { label: "Responses", color: "var(--chart-1)" },
} satisfies ChartConfig

const ratingConfig = {
  count: { label: "Responses", color: "var(--chart-2)" },
} satisfies ChartConfig

export function MonthlyResponsesChart() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Monthly Responses</CardTitle>
        <CardDescription>Total responses collected per month this year</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={monthlyConfig} className="h-[280px] w-full">
          <BarChart data={monthlyResponses} margin={{ left: -8, right: 8, top: 8 }}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} width={48} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="responses" fill="var(--color-responses)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function RatingDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Rating Distribution</CardTitle>
        <CardDescription>How respondents rate your surveys</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={ratingConfig} className="h-[280px] w-full">
          <BarChart
            data={ratingDistribution}
            layout="vertical"
            margin={{ left: 8, right: 16, top: 4 }}
          >
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" tickLine={false} axisLine={false} fontSize={12} />
            <YAxis
              type="category"
              dataKey="rating"
              tickLine={false}
              axisLine={false}
              width={56}
              fontSize={12}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}

export function CompletionFunnel() {
  const max = completionFunnel[0].value
  return (
    <Card>
      <CardHeader>
        <CardTitle>Completion Funnel</CardTitle>
        <CardDescription>Respondent drop-off from open to complete</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {completionFunnel.map((stage, i) => {
          const pct = Math.round((stage.value / max) * 100)
          return (
            <div key={stage.stage}>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="font-medium">{stage.stage}</span>
                <span className="text-muted-foreground tabular-nums">
                  {stage.value.toLocaleString()} ({pct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: `var(--chart-${(i % 5) + 1})`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
