"use client"

import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from "react"

interface DemoContextType {
  isDemoMode: boolean
  toggleDemo: () => void
  demoTick: number
}

const DemoContext = createContext<DemoContextType>({
  isDemoMode: false,
  toggleDemo: () => {},
  demoTick: 0,
})

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [demoTick, setDemoTick] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const toggleDemo = useCallback(() => {
    setIsDemoMode((prev) => !prev)
  }, [])

  useEffect(() => {
    if (isDemoMode) {
      intervalRef.current = setInterval(() => {
        setDemoTick((t) => t + 1)
      }, 3000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setDemoTick(0)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isDemoMode])

  return (
    <DemoContext.Provider value={{ isDemoMode, toggleDemo, demoTick }}>
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  return useContext(DemoContext)
}
