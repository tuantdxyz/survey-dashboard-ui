import { PageHeader } from "@/components/dashboard/page-header"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { CategoriesChart } from "@/components/dashboard/categories-chart"
import {
  MonthlyResponsesChart,
  RatingDistributionChart,
  CompletionFunnel,
} from "@/components/dashboard/analytics-charts"

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <PageHeader
        title="Analytics"
        description="Dig into trends, ratings, and completion across your survey program."
      />

      <SummaryCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MonthlyResponsesChart />
        <CategoriesChart />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RatingDistributionChart />
        <CompletionFunnel />
      </div>
    </div>
  )
}
