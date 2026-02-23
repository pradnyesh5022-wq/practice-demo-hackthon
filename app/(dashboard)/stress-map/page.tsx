"use client"

import { useMemo, useState } from "react"
import { villages } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StressGauge, getSeverityBg } from "@/components/stress-gauge"
import { cn } from "@/lib/utils"
import { MapPin, Users, Truck, AlertTriangle } from "lucide-react"

// Interactive map component (Leaflet-ready scaffold)
// This uses a CSS-based map visualization that can be swapped for Leaflet
function VillageMapView({
  filteredVillages,
  selectedVillage,
  onSelect,
}: {
  filteredVillages: typeof villages
  selectedVillage: string | null
  onSelect: (id: string) => void
}) {
  // Normalize lat/lng to position within the map container
  const bounds = useMemo(() => {
    const lats = filteredVillages.map((v) => v.latitude)
    const lngs = filteredVillages.map((v) => v.longitude)
    return {
      minLat: Math.min(...lats) - 0.2,
      maxLat: Math.max(...lats) + 0.2,
      minLng: Math.min(...lngs) - 0.3,
      maxLng: Math.max(...lngs) + 0.3,
    }
  }, [filteredVillages])

  return (
    <div className="relative h-[500px] w-full rounded-lg bg-muted/30 border border-border overflow-hidden">
      {/* Grid lines for map feel */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={`h-${i}`} className="absolute w-full border-t border-foreground/20" style={{ top: `${(i + 1) * 10}%` }} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={`v-${i}`} className="absolute h-full border-l border-foreground/20" style={{ left: `${(i + 1) * 10}%` }} />
        ))}
      </div>

      {/* Map label */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 rounded-md bg-card/90 border border-border px-3 py-1.5 backdrop-blur-sm">
        <MapPin className="size-3 text-primary" />
        <span className="text-[10px] font-medium text-card-foreground">Aurangabad District - Interactive Map View</span>
      </div>

      {/* Village Markers */}
      {filteredVillages.map((v) => {
        const x = ((v.longitude - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100
        const y = ((bounds.maxLat - v.latitude) / (bounds.maxLat - bounds.minLat)) * 100
        const isSelected = selectedVillage === v.id

        const sizeClass = v.severity === "critical" ? "size-5" : v.severity === "high" ? "size-4" : "size-3.5"

        return (
          <button
            key={v.id}
            onClick={() => onSelect(v.id)}
            className={cn(
              "absolute z-20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-150",
              getSeverityBg(v.stressScore),
              sizeClass,
              isSelected && "ring-2 ring-foreground ring-offset-2 ring-offset-background scale-150 z-30"
            )}
            style={{
              left: `${Math.max(3, Math.min(97, x))}%`,
              top: `${Math.max(5, Math.min(95, y))}%`,
              transform: "translate(-50%, -50%)",
            }}
            title={`${v.name} - Score: ${v.stressScore}`}
          />
        )
      })}

      {/* Scale and attribution */}
      <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-card/90 border border-border px-2 py-1 backdrop-blur-sm">
        <span className="text-[9px] text-muted-foreground">Leaflet / Google Maps Ready</span>
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex items-center gap-3 rounded-md bg-card/90 border border-border px-3 py-1.5 backdrop-blur-sm">
        {[
          { label: "Low", color: "bg-severity-low" },
          { label: "Moderate", color: "bg-severity-moderate" },
          { label: "High", color: "bg-severity-high" },
          { label: "Critical", color: "bg-severity-critical" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className={cn("size-2 rounded-full", item.color)} />
            <span className="text-[9px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function StressMapPage() {
  const [selectedVillage, setSelectedVillage] = useState<string | null>(null)
  const [severityFilter, setSeverityFilter] = useState("all")

  const filtered = useMemo(() => {
    if (severityFilter === "all") return villages
    return villages.filter((v) => v.severity === severityFilter)
  }, [severityFilter])

  const selected = villages.find((v) => v.id === selectedVillage)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Stress Map</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Geospatial view of village-level water stress distribution
          </p>
        </div>
        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="h-9 w-36 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="critical">Critical Only</SelectItem>
            <SelectItem value="high">High Only</SelectItem>
            <SelectItem value="moderate">Moderate</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Map */}
        <div className="lg:col-span-2">
          <VillageMapView
            filteredVillages={filtered}
            selectedVillage={selectedVillage}
            onSelect={setSelectedVillage}
          />
        </div>

        {/* Detail Panel */}
        <div className="flex flex-col gap-4">
          {selected ? (
            <Card className="border-primary/20">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold">{selected.name}</CardTitle>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-[10px] capitalize",
                      selected.severity === "critical" && "border-severity-critical text-severity-critical",
                      selected.severity === "high" && "border-severity-high text-severity-high",
                      selected.severity === "moderate" && "border-severity-moderate text-severity-moderate",
                      selected.severity === "low" && "border-severity-low text-severity-low"
                    )}
                  >
                    {selected.severity}
                  </Badge>
                </div>
                <CardDescription className="text-xs">ID: {selected.id}</CardDescription>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="flex justify-center mb-4">
                  <StressGauge score={selected.stressScore} size="lg" />
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="size-3.5" />
                      <span>Population</span>
                    </div>
                    <span className="font-mono font-medium text-foreground">{selected.population.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Truck className="size-3.5" />
                      <span>Recommended Tankers</span>
                    </div>
                    <span className="font-mono font-medium text-foreground">{selected.tankersAssigned}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <AlertTriangle className="size-3.5" />
                      <span>Rainfall Deviation</span>
                    </div>
                    <span className="font-mono font-medium text-severity-critical">{selected.rainfallDeviation.toFixed(1)}%</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <AlertTriangle className="size-3.5" />
                      <span>Groundwater Drop</span>
                    </div>
                    <span className="font-mono font-medium text-severity-high">{selected.groundwaterDrop.toFixed(1)}%</span>
                  </div>
                </div>

                <div className="mt-4 rounded-lg bg-muted/50 p-3">
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-foreground">Risk Explanation:</span>{" "}
                    {selected.severity === "critical"
                      ? "This village shows severe water stress indicators. Immediate tanker allocation and monitoring recommended."
                      : selected.severity === "high"
                      ? "Elevated stress levels detected. Proactive resource allocation advised."
                      : selected.severity === "moderate"
                      ? "Moderate stress detected. Regular monitoring should continue."
                      : "Stress levels within acceptable range. Standard monitoring applies."}
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="flex flex-col items-center justify-center p-8">
              <MapPin className="size-8 text-muted-foreground/30 mb-2" />
              <p className="text-sm text-muted-foreground text-center">
                Select a village on the map to view details
              </p>
            </Card>
          )}

          {/* Summary Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold">Map Summary</CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Critical", count: villages.filter((v) => v.severity === "critical").length, color: "bg-severity-critical" },
                  { label: "High", count: villages.filter((v) => v.severity === "high").length, color: "bg-severity-high" },
                  { label: "Moderate", count: villages.filter((v) => v.severity === "moderate").length, color: "bg-severity-moderate" },
                  { label: "Low", count: villages.filter((v) => v.severity === "low").length, color: "bg-severity-low" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 rounded-md border border-border p-2">
                    <div className={cn("size-3 rounded-full", item.color)} />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-foreground">{item.count}</span>
                      <span className="text-[10px] text-muted-foreground">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
