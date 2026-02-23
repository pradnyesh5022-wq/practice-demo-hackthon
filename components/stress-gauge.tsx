"use client"

import { cn } from "@/lib/utils"

interface StressGaugeProps {
  score: number
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
}

function getSeverityColor(score: number) {
  if (score >= 75) return "text-severity-critical"
  if (score >= 60) return "text-severity-high"
  if (score >= 40) return "text-severity-moderate"
  return "text-severity-low"
}

function getSeverityBg(score: number) {
  if (score >= 75) return "bg-severity-critical"
  if (score >= 60) return "bg-severity-high"
  if (score >= 40) return "bg-severity-moderate"
  return "bg-severity-low"
}

function getSeverityLabel(score: number) {
  if (score >= 75) return "Critical"
  if (score >= 60) return "High"
  if (score >= 40) return "Moderate"
  return "Low"
}

export function StressGauge({ score, size = "md", showLabel = true }: StressGaugeProps) {
  const sizeClasses = {
    sm: "size-16",
    md: "size-24",
    lg: "size-32",
  }

  const textClasses = {
    sm: "text-sm",
    md: "text-xl",
    lg: "text-3xl",
  }

  const circumference = 2 * Math.PI * 40
  const progress = (score / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={cn("relative", sizeClasses[size])}>
        <svg viewBox="0 0 100 100" className="rotate-[-90deg]">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/50"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            className={cn("transition-all duration-700 ease-out", getSeverityColor(score))}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("font-bold font-mono", textClasses[size], getSeverityColor(score))}>{score}</span>
        </div>
      </div>
      {showLabel && (
        <div className="flex items-center gap-1.5">
          <div className={cn("size-2 rounded-full", getSeverityBg(score))} />
          <span className="text-xs font-medium text-muted-foreground">{getSeverityLabel(score)}</span>
        </div>
      )}
    </div>
  )
}

export { getSeverityColor, getSeverityBg, getSeverityLabel }
