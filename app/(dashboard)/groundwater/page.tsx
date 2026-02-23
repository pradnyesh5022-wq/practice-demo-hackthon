"use client"

import { groundwaterReadings, predictGroundwaterDecline } from "@/lib/mock-data"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine,
} from "recharts"
import { Waves, TrendingDown, AlertTriangle, Info } from "lucide-react"
import { Tooltip as UITooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useMemo } from "react"

export default function GroundwaterPage() {
  const validReadings = groundwaterReadings.filter((r) => r.depth !== null)
  const firstDepth = validReadings[0]?.depth ?? 0
  const lastDepth = validReadings[validReadings.length - 1]?.depth ?? 0
  const dropPercent = ((lastDepth - firstDepth) / firstDepth * 100).toFixed(1)

  const projection = useMemo(() => predictGroundwaterDecline(), [])

  const historicalData = groundwaterReadings.map((r) => ({
    month: r.month,
    depth: r.depth,
    projected: r.projected,
  }))

  const riskLevel = lastDepth > 14 ? "Critical" : lastDepth > 12 ? "High" : lastDepth > 10 ? "Moderate" : "Low"
  const riskColor = lastDepth > 14 ? "text-severity-critical" : lastDepth > 12 ? "text-severity-high" : lastDepth > 10 ? "text-severity-moderate" : "text-severity-low"

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Groundwater Intelligence</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Historical trends, risk classification, and 30-day projections
          </p>
        </div>
        <TooltipProvider>
          <UITooltip>
            <TooltipTrigger asChild>
              <div className="flex size-8 items-center justify-center rounded-md border border-border cursor-help">
                <Info className="size-4 text-muted-foreground" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="left" className="max-w-xs">
              <p className="text-xs">
                Groundwater depth is measured in meters below ground level (mbgl).
                Higher values indicate deeper water tables and greater stress.
                Projections use linear regression on 6-month trends.
              </p>
            </TooltipContent>
          </UITooltip>
        </TooltipProvider>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Current Depth"
          value={`${lastDepth} m`}
          icon={Waves}
          subtitle="Below ground level"
        />
        <StatCard
          title="6-Month Drop"
          value={`${dropPercent}%`}
          icon={TrendingDown}
          trend={{ value: "Declining trend", positive: false }}
          iconClassName="bg-severity-high/10"
        />
        <StatCard
          title="Risk Level"
          value={riskLevel}
          icon={AlertTriangle}
          subtitle="Based on depth classification"
          iconClassName="bg-severity-critical/10"
        />
        <StatCard
          title="30-Day Projection"
          value={`${projection[0]?.projected ?? "--"} m`}
          icon={Waves}
          subtitle="Expected next month"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Historical Depth */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Historical Groundwater Depth</CardTitle>
            <CardDescription className="text-xs">Depth in meters below ground level (mbgl)</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="depthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <YAxis reversed fontSize={11} tick={{ fill: "var(--muted-foreground)" }} label={{ value: "Depth (m)", angle: -90, position: "insideLeft", style: { fontSize: 10, fill: "var(--muted-foreground)" } }} />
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
                <ReferenceLine y={12} stroke="var(--severity-high)" strokeDasharray="3 3" label={{ value: "High Risk", fill: "var(--severity-high)", fontSize: 10 }} />
                <Area
                  type="monotone"
                  dataKey="depth"
                  stroke="var(--chart-1)"
                  fill="url(#depthGrad)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "var(--chart-1)" }}
                  name="Actual Depth"
                  connectNulls={false}
                />
                <Line
                  type="monotone"
                  dataKey="projected"
                  stroke="var(--chart-2)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ r: 3, fill: "var(--chart-2)" }}
                  name="Projected"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 30-Day Projection */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">30-Day Depth Projection</CardTitle>
            <CardDescription className="text-xs">Linear model extrapolation</CardDescription>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projection}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <YAxis reversed fontSize={11} tick={{ fill: "var(--muted-foreground)" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    fontSize: "12px",
                    color: "var(--card-foreground)",
                  }}
                />
                <ReferenceLine y={14} stroke="var(--severity-critical)" strokeDasharray="3 3" label={{ value: "Critical", fill: "var(--severity-critical)", fontSize: 10 }} />
                <Line
                  type="monotone"
                  dataKey="projected"
                  stroke="var(--chart-3)"
                  strokeWidth={2.5}
                  dot={{ r: 5, fill: "var(--chart-3)" }}
                  name="Projected Depth"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Risk Classification */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-semibold">Risk Level Classification</CardTitle>
          <CardDescription className="text-xs">Based on groundwater depth below ground level</CardDescription>
        </CardHeader>
        <CardContent className="pb-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: "Safe", range: "0 - 8m", color: "bg-severity-low", textColor: "text-severity-low" },
              { label: "Moderate", range: "8 - 12m", color: "bg-severity-moderate", textColor: "text-severity-moderate" },
              { label: "High", range: "12 - 14m", color: "bg-severity-high", textColor: "text-severity-high" },
              { label: "Critical", range: "> 14m", color: "bg-severity-critical", textColor: "text-severity-critical" },
            ].map((level) => (
              <div
                key={level.label}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <div className={`size-3 rounded-full ${level.color}`} />
                <div className="flex flex-col">
                  <span className={`text-xs font-semibold ${level.textColor}`}>{level.label}</span>
                  <span className="text-[10px] text-muted-foreground">{level.range}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Current groundwater depth of <span className={`font-semibold ${riskColor}`}>{lastDepth}m</span> classifies
              the district at <Badge variant="outline" className="mx-1 text-[10px]">{riskLevel}</Badge> risk level.
              At the current rate of decline, the water table is projected to reach critical levels within the next 30 days.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
