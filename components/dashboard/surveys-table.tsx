"use client"

import { Eye, Pencil } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { recentSurveys, type SurveyStatus } from "@/lib/dummy-data"
import { cn } from "@/lib/utils"

const statusStyles: Record<SurveyStatus, string> = {
  Active: "border-transparent bg-primary/10 text-primary",
  Draft: "border-transparent bg-muted text-muted-foreground",
  Closed: "border-transparent bg-accent text-accent-foreground",
}

export function SurveysTable() {
  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Recent Surveys</CardTitle>
        <CardDescription>Your most recently created surveys</CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-6">Survey Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Responses</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="pr-6 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentSurveys.map((survey) => (
                <TableRow key={survey.id}>
                  <TableCell className="pl-6 font-medium">{survey.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={cn("font-medium", statusStyles[survey.status])}>
                      {survey.status}
                    </Badge>
                  </TableCell>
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
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
