import { MessageSquarePlus, FilePlus2, CheckCircle2, PencilLine } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { recentActivity, type Activity } from "@/lib/dummy-data"

const config: Record<Activity["type"], { icon: typeof MessageSquarePlus; className: string }> = {
  response: { icon: MessageSquarePlus, className: "bg-primary/10 text-primary" },
  created: { icon: FilePlus2, className: "bg-chart-2/15 text-chart-2" },
  closed: { icon: CheckCircle2, className: "bg-chart-5/15 text-chart-5" },
  edited: { icon: PencilLine, className: "bg-accent text-accent-foreground" },
}

export function ActivityPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest events across your surveys</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="relative space-y-5">
          {recentActivity.map((item) => {
            const { icon: Icon, className } = config[item.type]
            return (
              <li key={item.id} className="flex gap-3">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${className}`}>
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">{item.title}</p>
                  <p className="truncate text-sm text-muted-foreground">{item.detail}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.time}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}
