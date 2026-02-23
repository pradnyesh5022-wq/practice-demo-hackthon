"use client"

import { useState, useMemo } from "react"
import { villages } from "@/lib/mock-data"
import { StressGauge, getSeverityBg, getSeverityColor } from "@/components/stress-gauge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, ArrowUpDown, Info } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip"

type SortKey = "name" | "stressScore" | "population" | "priorityScore"

export default function StressIndexPage() {
  const [search, setSearch] = useState("")
  const [severityFilter, setSeverityFilter] = useState<string>("all")
  const [sortKey, setSortKey] = useState<SortKey>("stressScore")
  const [sortAsc, setSortAsc] = useState(false)

  const filtered = useMemo(() => {
    let list = [...villages]
    if (search) {
      list = list.filter((v) => v.name.toLowerCase().includes(search.toLowerCase()))
    }
    if (severityFilter !== "all") {
      list = list.filter((v) => v.severity === severityFilter)
    }
    list.sort((a, b) => {
      const aVal = a[sortKey]
      const bVal = b[sortKey]
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortAsc ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }
      return sortAsc ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number)
    })
    return list
  }, [search, severityFilter, sortKey, sortAsc])

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc)
    } else {
      setSortKey(key)
      setSortAsc(false)
    }
  }

  const avgStress = Math.round(villages.reduce((s, v) => s + v.stressScore, 0) / villages.length)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Water Stress Index</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Village-level stress scoring and classification engine
        </p>
      </div>

      {/* Formula Card + Average Gauge */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <CardTitle className="text-sm font-semibold">Stress Score Formula</CardTitle>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="size-3.5 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs">
                    <p className="text-xs">
                      The Water Stress Index is a composite metric that combines multiple
                      factors to assess drought vulnerability at the village level.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="rounded-lg bg-muted/50 p-4 font-mono text-sm">
              <p className="text-foreground font-semibold mb-3">Stress Score =</p>
              <div className="flex flex-col gap-1.5 pl-4">
                <p className="text-muted-foreground"><span className="text-chart-1 font-semibold">0.4</span> {'x Rainfall Deviation %'}</p>
                <p className="text-muted-foreground">+ <span className="text-chart-2 font-semibold">0.3</span> {'x Groundwater Drop %'}</p>
                <p className="text-muted-foreground">+ <span className="text-chart-4 font-semibold">0.2</span> {'x Population Load Index'}</p>
                <p className="text-muted-foreground">+ <span className="text-chart-5 font-semibold">0.1</span> {'x Historical Tanker Demand'}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {[
                { range: "0 - 40", label: "Low", color: "bg-severity-low" },
                { range: "40 - 60", label: "Moderate", color: "bg-severity-moderate" },
                { range: "60 - 75", label: "High", color: "bg-severity-high" },
                { range: "75+", label: "Critical", color: "bg-severity-critical" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 rounded-md border border-border p-2">
                  <div className={cn("size-3 rounded-full", item.color)} />
                  <div>
                    <span className="text-xs font-medium text-foreground">{item.label}</span>
                    <span className="text-[10px] text-muted-foreground ml-1">({item.range})</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center justify-center">
          <CardHeader className="pb-1 text-center">
            <CardTitle className="text-sm font-semibold">District Average</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center pb-4">
            <StressGauge score={avgStress} size="lg" />
            <p className="mt-2 text-xs text-muted-foreground text-center">
              Average across {villages.length} villages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search village..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-9 text-sm"
          />
        </div>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="h-9 w-36 text-xs">
            <SelectValue placeholder="Filter severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severity</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="moderate">Moderate</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
        <Badge variant="outline" className="text-xs">
          {filtered.length} villages
        </Badge>
      </div>

      {/* Village Ranking Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs w-8">#</TableHead>
                  <TableHead className="text-xs">
                    <Button variant="ghost" size="sm" onClick={() => toggleSort("name")} className="h-6 px-1 text-xs">
                      Village <ArrowUpDown className="size-3 ml-1" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-xs">
                    <Button variant="ghost" size="sm" onClick={() => toggleSort("stressScore")} className="h-6 px-1 text-xs">
                      Stress Score <ArrowUpDown className="size-3 ml-1" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-xs">Severity</TableHead>
                  <TableHead className="text-xs">Breakdown</TableHead>
                  <TableHead className="text-xs">
                    <Button variant="ghost" size="sm" onClick={() => toggleSort("population")} className="h-6 px-1 text-xs">
                      Population <ArrowUpDown className="size-3 ml-1" />
                    </Button>
                  </TableHead>
                  <TableHead className="text-xs text-right">Tankers</TableHead>
                  <TableHead className="text-xs text-right">
                    <Button variant="ghost" size="sm" onClick={() => toggleSort("priorityScore")} className="h-6 px-1 text-xs">
                      Priority <ArrowUpDown className="size-3 ml-1" />
                    </Button>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((v, i) => (
                  <TableRow key={v.id}>
                    <TableCell className="text-xs text-muted-foreground font-mono">{i + 1}</TableCell>
                    <TableCell className="text-xs font-medium">{v.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                          <div
                            className={cn("h-full rounded-full transition-all", getSeverityBg(v.stressScore))}
                            style={{ width: `${v.stressScore}%` }}
                          />
                        </div>
                        <span className={cn("text-xs font-mono font-semibold", getSeverityColor(v.stressScore))}>
                          {v.stressScore}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px] capitalize",
                          v.severity === "critical" && "border-severity-critical text-severity-critical",
                          v.severity === "high" && "border-severity-high text-severity-high",
                          v.severity === "moderate" && "border-severity-moderate text-severity-moderate",
                          v.severity === "low" && "border-severity-low text-severity-low"
                        )}
                      >
                        {v.severity}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[10px] text-muted-foreground font-mono">
                      R:{Math.abs(v.rainfallDeviation).toFixed(0)}% G:{v.groundwaterDrop.toFixed(0)}%
                    </TableCell>
                    <TableCell className="text-xs font-mono">{v.population.toLocaleString()}</TableCell>
                    <TableCell className="text-xs text-right font-mono font-semibold">{v.tankersAssigned}</TableCell>
                    <TableCell className="text-xs text-right font-mono">{v.priorityScore}</TableCell>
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
