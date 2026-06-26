"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { responsesOverTime } from "@/lib/dummy-data"

const chartConfig = {
  responses: {
    label: "Responses",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig

export function ResponsesChart() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Responses Over Time</CardTitle>
        <CardDescription>Daily responses collected in the last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[280px] w-full">
          <AreaChart data={responsesOverTime} margin={{ left: -12, right: 8, top: 8 }}>
            <defs>
              <linearGradient id="fillResponses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-responses)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--color-responses)" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={28}
              fontSize={12}
            />
            <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} width={44} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Area
              dataKey="responses"
              type="monotone"
              fill="url(#fillResponses)"
              stroke="var(--color-responses)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
