"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useDemo } from "@/lib/demo-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { User, Bell, Play, Pause, Clock } from "lucide-react"
import { useEffect, useState } from "react"

export function TopBar() {
  const { isDemoMode, toggleDemo } = useDemo()
  const [time, setTime] = useState("")

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }))
    }
    update()
    const interval = setInterval(update, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="flex h-14 items-center gap-3 border-b border-border bg-card px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-6" />

      <div className="flex items-center gap-2">
        <Select defaultValue="aurangabad">
          <SelectTrigger className="h-8 w-40 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="aurangabad">Aurangabad</SelectItem>
            <SelectItem value="pune">Pune</SelectItem>
            <SelectItem value="nashik">Nashik</SelectItem>
            <SelectItem value="solapur">Solapur</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <Button
          variant={isDemoMode ? "default" : "outline"}
          size="sm"
          onClick={toggleDemo}
          className="h-7 gap-1.5 text-xs"
        >
          {isDemoMode ? <Pause className="size-3" /> : <Play className="size-3" />}
          {isDemoMode ? "Stop Demo" : "Demo Mode"}
        </Button>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div className="size-2 rounded-full bg-severity-low animate-pulse" />
          <span className="hidden sm:inline">Live</span>
        </div>

        <Separator orientation="vertical" className="h-6" />

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3" />
          <span>{time || "--:--"}</span>
        </div>

        <Button variant="ghost" size="icon" className="size-8 relative">
          <Bell className="size-4" />
          <Badge className="absolute -top-0.5 -right-0.5 size-4 items-center justify-center p-0 text-[9px]">
            3
          </Badge>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="size-8 rounded-full bg-primary/10">
              <User className="size-4 text-primary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm">Admin Officer</span>
                <span className="text-xs text-muted-foreground font-normal">collector@aurangabad.gov.in</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Audit Logs</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
