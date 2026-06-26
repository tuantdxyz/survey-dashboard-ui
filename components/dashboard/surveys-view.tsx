"use client"

import { useMemo, useState } from "react"
import { Plus, Search, Eye, Pencil, Trash2 } from "lucide-react"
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
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { recentSurveys, type SurveyStatus } from "@/lib/dummy-data"
import { cn } from "@/lib/utils"
import Link from "next/link";

const statusStyles: Record<SurveyStatus, string> = {
  Active: "border-transparent bg-primary/10 text-primary",
  Draft: "border-transparent bg-muted text-muted-foreground",
  Closed: "border-transparent bg-accent text-accent-foreground",
}

const filters: ("All" | SurveyStatus)[] = ["All", "Active", "Draft", "Closed"]

export function SurveysView() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"All" | SurveyStatus>("All")
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')

  const filtered = useMemo(() => {
    return recentSurveys.filter((s) => {
      const matchesQuery =
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())
      const matchesFilter = filter === "All" || s.status === filter
      return matchesQuery && matchesFilter
    })
  }, [query, filter])

  return (
    <>
      <PageHeader
        title="Surveys"
        description="Create, manage, and track all of your surveys in one place."
        action={
          <Link href="/surveys/new">
            <Button>
              <Plus className="h-4 w-4" />
              New Survey
            </Button>
          </Link>
        }
      />
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant={viewMode === 'list' ? "default" : "outline"}
          size="sm"
          onClick={() => setViewMode('list')}
        >
          List
        </Button>
        <Button
          variant={viewMode === 'grid' ? "default" : "outline"}
          size="sm"
          onClick={() => setViewMode('grid')}
        >
          Grid
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search surveys..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {viewMode === 'list' ? (
        <Card>
          <CardContent className="px-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Survey Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Questions</TableHead>
                    <TableHead className="text-right">Responses</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((survey) => (
                    <TableRow key={survey.id}>
                      <TableCell className="pl-6 font-medium">{survey.name}</TableCell>
                      <TableCell className="text-muted-foreground">{survey.category}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn("font-medium", statusStyles[survey.status])}>
                          {survey.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">{survey.questions}</TableCell>
                      <TableCell className="text-right tabular-nums">
                        {survey.responses.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground">{survey.created}</TableCell>
                      <TableCell className="pr-6">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="View survey">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Edit survey">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Delete survey">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filtered.length === 0 ? (
                    <TableRow className="hover:bg-transparent">
                      <TableCell colSpan={7} className="py-10 text-center text-muted-foreground">
                        No surveys match your search.
                      </TableCell>
                    </TableRow>
                  ) : null}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((survey) => (
            <Card key={survey.id}>
              <CardContent className="pt-6">
                <h3 className="font-medium">{survey.name}</h3>
                <p className="text-sm text-muted-foreground">{survey.category}</p>
                <Badge variant="outline" className={cn("font-medium mt-2", statusStyles[survey.status])}>
                  {survey.status}
                </Badge>
                <div className="flex justify-between mt-2 text-sm">
                  <span>{survey.questions} Qs</span>
                  <span>{survey.responses.toLocaleString()} Rs</span>
                </div>
              </CardContent>
              <div className="flex justify-end p-2 border-t">
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="View survey">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Edit survey">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Delete survey">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center py-10 text-muted-foreground">
              No surveys match your search.
            </p>
          )}
        </div>
      )}
    </>
  )
}
