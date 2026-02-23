"use client"

import { rainfallMonthly, district } from "@/lib/mock-data"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  ReferenceLine,
} from "recharts"
import { CloudRain, Droplets, TrendingDown, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"

function getDeviationSeverity(deviation: number) {
  const abs = Math.abs(deviation)
  if (abs >= 40) return { label: "Severe", color: "text-severity-critical", bg: "bg-severity-critical" }
  if (abs >= 25) return { label: "High", color: "text-severity-high", bg: "bg-severity-high" }
  if (abs >= 15) return { label: "Moderate", color: "text-severity-moderate", bg: "bg-severity-moderate" }
  return { label: "Normal", color: "text-severity-low", bg: "bg-severity-low" }
}

export default function RainfallPage() {
  const currentRainfall = district.currentRainfall
  const averageRainfall = district.averageRainfall
  const overallDeviation = ((currentRainfall - averageRainfall) / averageRainfall * 100).toFixed(1)

  const lineData = rainfallMonthly.map((m) => ({
    month: m.month,
    current: m.current,
    average: m.average,
  }))

  const deviationBarData = rainfallMonthly.map((m) => ({
    month: m.month,
    deviation: m.deviation,
  }))

  // Comparison data for multiple districts
  const districtComparison = [
    { name: "Aurangabad", deviation: -23.5, rainfall: 520 },
    { name: "Pune", deviation: -12.3, rainfall: 910 },
    { name: "Nashik", deviation: -31.7, rainfall: 440 },
    { name: "Solapur", deviation: -42.1, rainfall: 310 },
    { name: "Jalgaon", deviation: -18.4, rainfall: 580 },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Rainfall Analysis</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Current season rainfall monitoring and deviation analysis
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Current Rainfall"
          value={`${currentRainfall} mm`}
          icon={CloudRain}
          subtitle="This season"
        />
        <StatCard
          title="5-Year Average"
          value={`${averageRainfall} mm`}
          icon={Droplets}
          subtitle="Historical benchmark"
        />
        <StatCard
          title="Deviation"
          value={`${overallDeviation}%`}
          icon={TrendingDown}
          trend={{ value: "Below average", positive: false }}
          iconClassName="bg-severity-critical/10"
        />
        <StatCard
          title="Alert Level"
          value="High"
          icon={AlertTriangle}
          subtitle="Requires monitoring"
          iconClassName="bg-severity-high/10"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Rainfall Trend */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Rainfall Trend (Last 6 Months)</CardTitle>
            <CardDescription className="text-xs">Current vs. 5-year average</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={lineData}>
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
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="var(--chart-1)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "var(--chart-1)" }}
                  name="Current"
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3, fill: "var(--chart-2)" }}
                  name="5-Year Avg"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Deviation Bar Chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Deviation %</CardTitle>
            <CardDescription className="text-xs">Negative values indicate below-average rainfall</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={deviationBarData} barSize={32}>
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
                <ReferenceLine y={0} stroke="var(--muted-foreground)" strokeWidth={1} />
                <Bar dataKey="deviation" fill="var(--chart-3)" radius={[4, 4, 0, 0]} name="Deviation %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* District Comparison + Data Table */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* District Comparison */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">District Comparison</CardTitle>
            <CardDescription className="text-xs">Rainfall deviation across districts</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={districtComparison} layout="vertical" barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <YAxis dataKey="name" type="category" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--card-foreground)",
                  }}
                />
                <Bar dataKey="deviation" fill="var(--chart-1)" radius={[0, 4, 4, 0]} name="Deviation %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Deviation Formula + Monthly Table */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Monthly Rainfall Data</CardTitle>
            <CardDescription className="text-xs">
              {'Deviation % = ((Current - Avg) / Avg) x 100'}
            </CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <div className="overflow-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Month</TableHead>
                    <TableHead className="text-xs text-right">Current (mm)</TableHead>
                    <TableHead className="text-xs text-right">Average (mm)</TableHead>
                    <TableHead className="text-xs text-right">Deviation %</TableHead>
                    <TableHead className="text-xs">Severity</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rainfallMonthly.map((m) => {
                    const sev = getDeviationSeverity(m.deviation)
                    return (
                      <TableRow key={m.month}>
                        <TableCell className="text-xs font-medium">{m.month}</TableCell>
                        <TableCell className="text-xs text-right font-mono">{m.current}</TableCell>
                        <TableCell className="text-xs text-right font-mono">{m.average}</TableCell>
                        <TableCell className={cn("text-xs text-right font-mono", sev.color)}>
                          {m.deviation.toFixed(1)}%
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1.5">
                            <div className={cn("size-2 rounded-full", sev.bg)} />
                            <span className="text-[10px]">{sev.label}</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
