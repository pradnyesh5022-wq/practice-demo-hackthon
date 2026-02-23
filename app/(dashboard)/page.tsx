"use client"

import { useMemo, useState, useEffect } from "react"
import {
  villages,
  district,
  tankers,
  rainfallMonthly,
  demandForecast,
  aiInsights,
  getSeverityDistribution,
  preventiveVsReactive,
} from "@/lib/mock-data"
import { useDemo } from "@/lib/demo-context"
import { StatCard } from "@/components/stat-card"
import { StressGauge } from "@/components/stress-gauge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts"
import {
  Building2, AlertTriangle, ShieldAlert, Truck, TrendingUp, Brain, ShieldCheck, Zap, ArrowRight,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { getSeverityBg } from "@/components/stress-gauge"

export default function DashboardPage() {
  const { isDemoMode, demoTick } = useDemo()
  const [insightIndex, setInsightIndex] = useState(0)

  useEffect(() => {
    if (isDemoMode) {
      setInsightIndex(demoTick % aiInsights.length)
    }
  }, [isDemoMode, demoTick])

  const stats = useMemo(() => {
    const critical = villages.filter((v) => v.severity === "critical").length
    const high = villages.filter((v) => v.severity === "high").length
    const totalTankers = villages.reduce((s, v) => s + v.tankersAssigned, 0)
    const projected = Math.round(totalTankers * 1.18)
    return { total: villages.length, critical, high, totalTankers, projected }
  }, [])

  const severityData = useMemo(() => getSeverityDistribution(), [])

  const rainfallChartData = rainfallMonthly.map((m) => ({
    month: m.month,
    deviation: Math.abs(m.deviation),
  }))

  const topAllocations = [...villages]
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 8)

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Executive Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          District: {district.name} &middot; Comprehensive drought intelligence overview
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard
          title="Total Villages"
          value={stats.total}
          icon={Building2}
          subtitle="Under monitoring"
        />
        <StatCard
          title="Critical Risk"
          value={stats.critical}
          icon={ShieldAlert}
          trend={{ value: "+2 this week", positive: false }}
          iconClassName="bg-severity-critical/10"
        />
        <StatCard
          title="High Risk"
          value={stats.high}
          icon={AlertTriangle}
          iconClassName="bg-severity-high/10"
        />
        <StatCard
          title="Tankers Today"
          value={stats.totalTankers}
          icon={Truck}
          subtitle="Active deployments"
        />
        <StatCard
          title="7-Day Forecast"
          value={stats.projected}
          icon={TrendingUp}
          trend={{ value: "+18% projected", positive: false }}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Severity Pie */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Stress Severity Distribution</CardTitle>
            <CardDescription className="text-xs">Village-level classification</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center pb-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="var(--card)"
                >
                  {severityData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--card-foreground)",
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Rainfall Deviation */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Rainfall Deviation</CardTitle>
            <CardDescription className="text-xs">Absolute % deviation from 5-yr average</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={rainfallChartData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <YAxis fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--card-foreground)",
                  }}
                />
                <Bar dataKey="deviation" fill="var(--chart-1)" radius={[4, 4, 0, 0]} name="Deviation %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">7-Day Tanker Forecast</CardTitle>
            <CardDescription className="text-xs">Predicted daily tanker demand</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={demandForecast} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="day" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <YAxis fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--card-foreground)",
                  }}
                />
                <Bar dataKey="tankers" fill="var(--chart-2)" radius={[4, 4, 0, 0]} name="Tankers" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Lower Cards Row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Allocation Table */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Tanker Allocation Summary</CardTitle>
            <CardDescription className="text-xs">Top priority villages by allocation score</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Village</TableHead>
                    <TableHead className="text-xs">Stress</TableHead>
                    <TableHead className="text-xs">Severity</TableHead>
                    <TableHead className="text-xs text-right">Tankers</TableHead>
                    <TableHead className="text-xs text-right">Priority</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topAllocations.map((v) => (
                    <TableRow key={v.id}>
                      <TableCell className="text-xs font-medium">{v.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-12 rounded-full bg-muted overflow-hidden">
                            <div
                              className={cn("h-full rounded-full", getSeverityBg(v.stressScore))}
                              style={{ width: `${v.stressScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono">{v.stressScore}</span>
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
                      <TableCell className="text-xs text-right font-mono">{v.tankersAssigned}</TableCell>
                      <TableCell className="text-xs text-right font-mono">{v.priorityScore}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="flex flex-col gap-4">
          {/* Preventive vs Reactive */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Preventive vs Reactive</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1 rounded-lg bg-severity-low/10 p-3">
                  <ShieldCheck className="size-4 text-severity-low mb-1" />
                  <span className="text-[10px] text-muted-foreground uppercase">Preventive</span>
                  <span className="text-lg font-bold text-foreground">{preventiveVsReactive.preventive.villages}</span>
                  <span className="text-[10px] text-muted-foreground">Cost: {preventiveVsReactive.preventive.cost}</span>
                  <span className="text-[10px] text-severity-low font-medium">Eff: {preventiveVsReactive.preventive.efficiency}</span>
                </div>
                <div className="flex flex-col gap-1 rounded-lg bg-severity-critical/10 p-3">
                  <Zap className="size-4 text-severity-critical mb-1" />
                  <span className="text-[10px] text-muted-foreground uppercase">Reactive</span>
                  <span className="text-lg font-bold text-foreground">{preventiveVsReactive.reactive.villages}</span>
                  <span className="text-[10px] text-muted-foreground">Cost: {preventiveVsReactive.reactive.cost}</span>
                  <span className="text-[10px] text-severity-critical font-medium">Eff: {preventiveVsReactive.reactive.efficiency}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Insight */}
          <Card className="border-primary/20 bg-primary/[0.03]">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-md bg-primary/10">
                  <Brain className="size-4 text-primary" />
                </div>
                <CardTitle className="text-sm font-semibold">AI Insight</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {aiInsights[insightIndex]}
              </p>
              {isDemoMode && (
                <div className="mt-3 flex items-center gap-1 text-[10px] text-primary">
                  <ArrowRight className="size-3" />
                  <span>Auto-refreshing in demo mode</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
