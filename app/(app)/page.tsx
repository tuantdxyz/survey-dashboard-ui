import { SummaryCards } from "@/components/dashboard/summary-cards"
import { ResponsesChart } from "@/components/dashboard/responses-chart"
import { CategoriesChart } from "@/components/dashboard/categories-chart"
import { SurveysTable } from "@/components/dashboard/surveys-table"
import { ActivityPanel } from "@/components/dashboard/activity-panel"

export default function DashboardPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-balance">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back, Alex. Here&apos;s an overview of your surveys.
        </p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ResponsesChart />
        <CategoriesChart />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SurveysTable />
        <ActivityPanel />
      </div>
    </div>
  )
}
