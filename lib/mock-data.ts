// ============================================
// AquaSentinel – Mock Data
// ============================================

export interface Village {
  id: string
  name: string
  latitude: number
  longitude: number
  population: number
  rainfallDeviation: number
  groundwaterDrop: number
  historicalDemand: number
  stressScore: number
  severity: "low" | "moderate" | "high" | "critical"
  tankersAssigned: number
  priorityScore: number
}

export interface District {
  name: string
  averageRainfall: number
  currentRainfall: number
}

export interface Tanker {
  id: string
  status: "active" | "idle" | "maintenance" | "en-route" | "completed"
  assignedVillage: string
  routeDistance: number
  estimatedTime: number
  driver: string
  capacity: number
}

export interface RainfallMonth {
  month: string
  current: number
  average: number
  deviation: number
}

export interface GroundwaterReading {
  month: string
  depth: number
  projected: number
}

// --- Stress Score Calculation ---
export function calculateStressScore(
  rainfallDeviation: number,
  groundwaterDrop: number,
  populationLoadIndex: number,
  historicalDemand: number
): number {
  const score =
    0.4 * Math.abs(rainfallDeviation) +
    0.3 * groundwaterDrop +
    0.2 * populationLoadIndex +
    0.1 * historicalDemand
  return Math.min(100, Math.max(0, Math.round(score)))
}

export function getSeverity(score: number): Village["severity"] {
  if (score >= 75) return "critical"
  if (score >= 60) return "high"
  if (score >= 40) return "moderate"
  return "low"
}

export function getTankerCount(score: number): number {
  if (score > 75) return 3
  if (score >= 50) return 2
  return 1
}

// --- Villages ---
const villageNames = [
  "Kalapani", "Sundarpur", "Devgadh", "Bhimtal", "Ratnagiri",
  "Jaleshwar", "Nandur", "Padmavati", "Tarnaka", "Ananthpur",
  "Kedarnath", "Govindpur", "Shivgad", "Malhar", "Chitrakoot",
  "Dhanora", "Wardha", "Solapur", "Parbhani", "Osmanabad",
  "Nanded", "Jalgaon", "Bhandara", "Chandrapur", "Yavatmal",
]

function generateVillages(): Village[] {
  return villageNames.map((name, i) => {
    const rainfallDeviation = -(Math.random() * 60 + 5)
    const groundwaterDrop = Math.random() * 50 + 5
    const population = Math.floor(Math.random() * 15000 + 2000)
    const populationLoadIndex = (population / 15000) * 100
    const historicalDemand = Math.floor(Math.random() * 80 + 10)

    const stressScore = calculateStressScore(
      rainfallDeviation,
      groundwaterDrop,
      populationLoadIndex,
      historicalDemand
    )

    return {
      id: `V${String(i + 1).padStart(3, "0")}`,
      name,
      latitude: 18.5 + Math.random() * 2.5,
      longitude: 73.5 + Math.random() * 3,
      population,
      rainfallDeviation: Math.round(rainfallDeviation * 10) / 10,
      groundwaterDrop: Math.round(groundwaterDrop * 10) / 10,
      historicalDemand,
      stressScore,
      severity: getSeverity(stressScore),
      tankersAssigned: getTankerCount(stressScore),
      priorityScore: Math.round(0.6 * stressScore + 0.4 * (population / 150)),
    }
  })
}

export const villages: Village[] = generateVillages()

// --- District ---
export const district: District = {
  name: "Aurangabad",
  averageRainfall: 680,
  currentRainfall: 520,
}

// --- Tankers ---
export const tankers: Tanker[] = [
  { id: "TK-001", status: "active", assignedVillage: "Kalapani", routeDistance: 24, estimatedTime: 45, driver: "R. Patil", capacity: 10000 },
  { id: "TK-002", status: "en-route", assignedVillage: "Devgadh", routeDistance: 18, estimatedTime: 35, driver: "S. More", capacity: 10000 },
  { id: "TK-003", status: "active", assignedVillage: "Bhimtal", routeDistance: 32, estimatedTime: 55, driver: "A. Jadhav", capacity: 12000 },
  { id: "TK-004", status: "idle", assignedVillage: "", routeDistance: 0, estimatedTime: 0, driver: "V. Deshmukh", capacity: 10000 },
  { id: "TK-005", status: "completed", assignedVillage: "Sundarpur", routeDistance: 15, estimatedTime: 28, driver: "P. Kulkarni", capacity: 8000 },
  { id: "TK-006", status: "en-route", assignedVillage: "Ratnagiri", routeDistance: 42, estimatedTime: 70, driver: "M. Shinde", capacity: 12000 },
  { id: "TK-007", status: "active", assignedVillage: "Nandur", routeDistance: 28, estimatedTime: 50, driver: "K. Bhosale", capacity: 10000 },
  { id: "TK-008", status: "maintenance", assignedVillage: "", routeDistance: 0, estimatedTime: 0, driver: "D. Pawar", capacity: 10000 },
  { id: "TK-009", status: "active", assignedVillage: "Tarnaka", routeDistance: 36, estimatedTime: 60, driver: "H. Gaikwad", capacity: 12000 },
  { id: "TK-010", status: "en-route", assignedVillage: "Padmavati", routeDistance: 20, estimatedTime: 38, driver: "J. Nimbalkar", capacity: 8000 },
  { id: "TK-011", status: "idle", assignedVillage: "", routeDistance: 0, estimatedTime: 0, driver: "L. Waghmare", capacity: 10000 },
  { id: "TK-012", status: "active", assignedVillage: "Ananthpur", routeDistance: 22, estimatedTime: 42, driver: "N. Thorat", capacity: 10000 },
]

// --- Rainfall Monthly Data ---
export const rainfallMonthly: RainfallMonth[] = [
  { month: "Sep", current: 180, average: 210, deviation: -14.3 },
  { month: "Oct", current: 95, average: 140, deviation: -32.1 },
  { month: "Nov", current: 40, average: 55, deviation: -27.3 },
  { month: "Dec", current: 15, average: 20, deviation: -25.0 },
  { month: "Jan", current: 8, average: 12, deviation: -33.3 },
  { month: "Feb", current: 5, average: 10, deviation: -50.0 },
]

// --- Groundwater Data ---
export const groundwaterReadings: GroundwaterReading[] = [
  { month: "Sep", depth: 8.2, projected: 8.2 },
  { month: "Oct", depth: 9.1, projected: 9.0 },
  { month: "Nov", depth: 10.5, projected: 10.2 },
  { month: "Dec", depth: 11.8, projected: 11.5 },
  { month: "Jan", depth: 13.2, projected: 12.8 },
  { month: "Feb", depth: 14.6, projected: 14.2 },
  { month: "Mar", depth: null as unknown as number, projected: 15.8 },
  { month: "Apr", depth: null as unknown as number, projected: 17.2 },
]

// --- Forecast ---
export const demandForecast = [
  { day: "Mon", tankers: 18 },
  { day: "Tue", tankers: 20 },
  { day: "Wed", tankers: 22 },
  { day: "Thu", tankers: 19 },
  { day: "Fri", tankers: 24 },
  { day: "Sat", tankers: 26 },
  { day: "Sun", tankers: 23 },
]

// --- AI Insights ---
export const aiInsights = [
  "Based on current rainfall deviation (-23.5%) and groundwater decline (18.2%), tanker demand may increase by 18% in next 14 days.",
  "Groundwater levels declined by 12% over 6 months. Villages in southern block are at highest risk.",
  "Village Kalapani requires urgent allocation due to stress score exceeding 80 for 3 consecutive readings.",
  "Projected tanker demand is rising. Recommend pre-positioning 4 additional tankers in Block-C.",
  "Rainfall deviation has worsened by 8% compared to last month. Groundwater recharge is minimal.",
]

// --- Severity distribution ---
export function getSeverityDistribution() {
  const counts = { low: 0, moderate: 0, high: 0, critical: 0 }
  villages.forEach((v) => counts[v.severity]++)
  return [
    { name: "Low", value: counts.low, fill: "var(--severity-low)" },
    { name: "Moderate", value: counts.moderate, fill: "var(--severity-moderate)" },
    { name: "High", value: counts.high, fill: "var(--severity-high)" },
    { name: "Critical", value: counts.critical, fill: "var(--severity-critical)" },
  ]
}

// --- Preventive vs Reactive ---
export const preventiveVsReactive = {
  preventive: { villages: 18, cost: "2.4L", efficiency: "87%" },
  reactive: { villages: 7, cost: "8.1L", efficiency: "42%" },
}

// --- API-ready placeholders ---
export async function fetchRainfallData() {
  // Placeholder: Replace with Supabase / API fetch
  return rainfallMonthly
}

export function predictGroundwaterDecline() {
  // Placeholder: Replace with ML model / API
  const lastDepth = 14.6
  const monthlyDecline = 1.2
  return Array.from({ length: 4 }, (_, i) => ({
    month: ["Mar", "Apr", "May", "Jun"][i],
    projected: Math.round((lastDepth + monthlyDecline * (i + 1)) * 10) / 10,
  }))
}
