import { Star } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { responseEntries } from "@/lib/dummy-data"
import { cn } from "@/lib/utils"

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i < rating ? "fill-primary text-primary" : "text-muted-foreground/30",
          )}
        />
      ))}
    </div>
  )
}

const stats = [
  { label: "Total Responses", value: "12,840" },
  { label: "Avg. Rating", value: "4.2" },
  { label: "Completion Rate", value: "78%" },
  { label: "Today", value: "164" },
]

export default function ResponsesPage() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <PageHeader
        title="Responses"
        description="Browse and review individual responses across all your surveys."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="px-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Respondent</TableHead>
                  <TableHead>Survey</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="pr-6 text-right">Submitted</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {responseEntries.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-accent text-accent-foreground text-xs">
                            {initials(r.respondent)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-medium leading-tight">{r.respondent}</p>
                          <p className="truncate text-xs text-muted-foreground">{r.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{r.survey}</TableCell>
                    <TableCell>
                      <Stars rating={r.rating} />
                    </TableCell>
                    <TableCell>
                      {r.complete ? (
                        <Badge variant="outline" className="border-transparent bg-primary/10 text-primary">
                          Complete
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-transparent bg-muted text-muted-foreground">
                          Partial
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="pr-6 text-right text-muted-foreground">
                      {r.submitted}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
