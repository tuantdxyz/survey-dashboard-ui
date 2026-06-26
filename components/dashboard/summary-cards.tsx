import { FileText, MessageSquare, Activity, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { summaryStats } from "@/lib/dummy-data"
import { cn } from "@/lib/utils"

const icons = [FileText, MessageSquare, Activity, TrendingUp]

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryStats.map((stat, i) => {
        const Icon = icons[i]
        const positive = stat.trend >= 0
        return (
          <Card key={stat.label} className="overflow-hidden">
            <CardContent className="flex flex-col gap-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="h-[18px] w-[18px]" />
                </div>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="text-3xl font-semibold tracking-tight">{stat.value}</span>
                <div
                  className={cn(
                    "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium",
                    positive
                      ? "bg-primary/10 text-primary"
                      : "bg-destructive/10 text-destructive",
                  )}
                >
                  {positive ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {Math.abs(stat.trend)}%
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{stat.trendLabel}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
