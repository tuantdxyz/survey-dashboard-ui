export type SurveyStatus = "Active" | "Draft" | "Closed"

export type Survey = {
  id: string
  name: string
  status: SurveyStatus
  responses: number
  created: string
  category: string
  questions: number
}

export type SummaryStat = {
  label: string
  value: string
  trend: number
  trendLabel: string
}

export const summaryStats: SummaryStat[] = [
  { label: "Total Surveys", value: "48", trend: 12.5, trendLabel: "vs last month" },
  { label: "Total Responses", value: "12,840", trend: 8.2, trendLabel: "vs last month" },
  { label: "Active Surveys", value: "16", trend: -3.1, trendLabel: "vs last month" },
  { label: "Response Rate", value: "68%", trend: 4.7, trendLabel: "vs last month" },
]

// Responses over the last 30 days
export const responsesOverTime = Array.from({ length: 30 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() - (29 - i))
  const base = 220 + Math.sin(i / 3) * 90 + i * 6
  const noise = (i * 37) % 60
  return {
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    responses: Math.round(base + noise),
  }
})

export const categoryDistribution = [
  { category: "Customer Feedback", value: 38, fill: "var(--color-feedback)" },
  { category: "Product Research", value: 24, fill: "var(--color-product)" },
  { category: "Employee Survey", value: 18, fill: "var(--color-employee)" },
  { category: "Market Study", value: 12, fill: "var(--color-market)" },
  { category: "Event Feedback", value: 8, fill: "var(--color-event)" },
]

export const recentSurveys: Survey[] = [
  { id: "1", name: "Q2 Customer Satisfaction", status: "Active", responses: 1248, created: "Jun 12, 2026", category: "Customer Feedback", questions: 14 },
  { id: "2", name: "New Feature Onboarding", status: "Active", responses: 892, created: "Jun 8, 2026", category: "Product Research", questions: 9 },
  { id: "3", name: "Annual Employee Engagement", status: "Draft", responses: 0, created: "Jun 5, 2026", category: "Employee Survey", questions: 22 },
  { id: "4", name: "Website Usability Test", status: "Closed", responses: 2104, created: "May 28, 2026", category: "Product Research", questions: 11 },
  { id: "5", name: "Product Pricing Research", status: "Active", responses: 567, created: "May 22, 2026", category: "Market Study", questions: 8 },
  { id: "6", name: "Post-Webinar Feedback", status: "Closed", responses: 341, created: "May 15, 2026", category: "Event Feedback", questions: 6 },
  { id: "7", name: "Brand Perception Study", status: "Draft", responses: 0, created: "May 9, 2026", category: "Market Study", questions: 15 },
  { id: "8", name: "Mobile App Beta Survey", status: "Active", responses: 738, created: "May 3, 2026", category: "Product Research", questions: 12 },
  { id: "9", name: "Support Experience Check", status: "Closed", responses: 1592, created: "Apr 26, 2026", category: "Customer Feedback", questions: 7 },
  { id: "10", name: "Remote Work Pulse", status: "Active", responses: 423, created: "Apr 19, 2026", category: "Employee Survey", questions: 10 },
]

export type ResponseEntry = {
  id: string
  respondent: string
  email: string
  survey: string
  submitted: string
  rating: number
  complete: boolean
}

export const responseEntries: ResponseEntry[] = [
  { id: "r1", respondent: "Jordan Lee", email: "jordan.lee@example.com", survey: "Q2 Customer Satisfaction", submitted: "2 min ago", rating: 5, complete: true },
  { id: "r2", respondent: "Priya Patel", email: "priya.patel@example.com", survey: "New Feature Onboarding", submitted: "18 min ago", rating: 4, complete: true },
  { id: "r3", respondent: "Marcus Chen", email: "marcus.chen@example.com", survey: "Q2 Customer Satisfaction", submitted: "47 min ago", rating: 3, complete: false },
  { id: "r4", respondent: "Sofia Rossi", email: "sofia.rossi@example.com", survey: "Product Pricing Research", submitted: "1 hour ago", rating: 5, complete: true },
  { id: "r5", respondent: "Liam Murphy", email: "liam.murphy@example.com", survey: "Mobile App Beta Survey", submitted: "2 hours ago", rating: 2, complete: true },
  { id: "r6", respondent: "Amara Okafor", email: "amara.okafor@example.com", survey: "New Feature Onboarding", submitted: "3 hours ago", rating: 4, complete: false },
  { id: "r7", respondent: "Noah Schmidt", email: "noah.schmidt@example.com", survey: "Remote Work Pulse", submitted: "5 hours ago", rating: 5, complete: true },
  { id: "r8", respondent: "Hana Kim", email: "hana.kim@example.com", survey: "Q2 Customer Satisfaction", submitted: "6 hours ago", rating: 4, complete: true },
  { id: "r9", respondent: "Diego Alvarez", email: "diego.alvarez@example.com", survey: "Mobile App Beta Survey", submitted: "Yesterday", rating: 3, complete: true },
  { id: "r10", respondent: "Emma Wilson", email: "emma.wilson@example.com", survey: "Product Pricing Research", submitted: "Yesterday", rating: 5, complete: true },
]

// Monthly responses for analytics
export const monthlyResponses = [
  { month: "Jan", responses: 4200, surveys: 6 },
  { month: "Feb", responses: 5100, surveys: 7 },
  { month: "Mar", responses: 6800, surveys: 9 },
  { month: "Apr", responses: 7400, surveys: 11 },
  { month: "May", responses: 9200, surveys: 13 },
  { month: "Jun", responses: 12840, surveys: 16 },
]

// Average rating distribution for analytics
export const ratingDistribution = [
  { rating: "5 stars", count: 5420 },
  { rating: "4 stars", count: 4180 },
  { rating: "3 stars", count: 1890 },
  { rating: "2 stars", count: 870 },
  { rating: "1 star", count: 480 },
]

// Completion funnel for analytics
export const completionFunnel = [
  { stage: "Opened", value: 18400 },
  { stage: "Started", value: 15200 },
  { stage: "Halfway", value: 12100 },
  { stage: "Completed", value: 9200 },
]

export type Activity = {
  id: string
  type: "response" | "created" | "closed" | "edited"
  title: string
  detail: string
  time: string
}

export const recentActivity: Activity[] = [
  { id: "1", type: "response", title: "New response submitted", detail: "Q2 Customer Satisfaction", time: "2 min ago" },
  { id: "2", type: "created", title: "Survey created", detail: "Product Pricing Research", time: "1 hour ago" },
  { id: "3", type: "response", title: "12 responses submitted", detail: "New Feature Onboarding", time: "3 hours ago" },
  { id: "4", type: "edited", title: "Survey edited", detail: "Brand Perception Study", time: "5 hours ago" },
  { id: "5", type: "closed", title: "Survey closed", detail: "Website Usability Test", time: "Yesterday" },
  { id: "6", type: "response", title: "New response submitted", detail: "Post-Webinar Feedback", time: "Yesterday" },
]
