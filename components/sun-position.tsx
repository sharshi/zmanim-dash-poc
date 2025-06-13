"use client"

import { useEffect, useState } from "react"
import { Sun, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface SunPositionProps {
  zmanim: {
    alotHashachar: string
    misheyakir: string
    sunrise: string
    sofZmanShma: string
    sofZmanTfilla: string
    chatzot: string
    minchaGedola: string
    minchaKetana: string
    plagHamincha: string
    sunset: string
    tzeit: string
    tzeitTaanit: string
  }
}

export function SunPosition({ zmanim }: SunPositionProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  // Parse all zmanim times
  const times = {
    alotHashachar: new Date(zmanim.alotHashachar),
    misheyakir: new Date(zmanim.misheyakir),
    sunrise: new Date(zmanim.sunrise),
    sofZmanShma: new Date(zmanim.sofZmanShma),
    sofZmanTfilla: new Date(zmanim.sofZmanTfilla),
    chatzot: new Date(zmanim.chatzot),
    minchaGedola: new Date(zmanim.minchaGedola),
    minchaKetana: new Date(zmanim.minchaKetana),
    plagHamincha: new Date(zmanim.plagHamincha),
    sunset: new Date(zmanim.sunset),
    tzeit: new Date(zmanim.tzeit),
    tzeitTaanit: new Date(zmanim.tzeitTaanit),
  }

  // Create a 24-hour window centered around chatzot (midday)
  const midnightBefore = new Date(times.chatzot)
  midnightBefore.setHours(0, 0, 0, 0)

  const midnightAfter = new Date(times.chatzot)
  midnightAfter.setHours(24, 0, 0, 0)

  // Update current time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  // Format time for display
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  // Determine if it's currently day or night
  const isDaytime = currentTime >= times.sunrise && currentTime <= times.sunset

  // Calculate position on the 24-hour arc (0-100%)
  const calculateTimePosition = (time: Date) => {
    const totalDayMs = midnightAfter.getTime() - midnightBefore.getTime()
    const elapsedMs = time.getTime() - midnightBefore.getTime()
    return Math.max(0, Math.min(100, (elapsedMs / totalDayMs) * 100))
  }

  // Get the x positions for key times
  const sunriseX = calculateTimePosition(times.sunrise)
  const sunsetX = calculateTimePosition(times.sunset)
  const chatzotX = calculateTimePosition(times.chatzot)

  // Calculate midnight position (12 hours from chatzot)
  let midnightX
  if (chatzotX < 50) {
    midnightX = chatzotX + 50
  } else {
    midnightX = chatzotX - 50
  }

  // Calculate y-position on the arc for a given x position (0-100%)
  const getYPosition = (x: number) => {
    // The horizon is at y=50
    // The highest point (chatzot) should be at y=10 (40 units above horizon)
    // The lowest point (midnight) should be at y=90 (40 units below horizon)

    // For daytime (between sunrise and sunset)
    if (x >= sunriseX && x <= sunsetX) {
      // Create a semicircle arc that:
      // - Is exactly at y=50 at sunrise and sunset
      // - Peaks at y=10 at chatzot

      // Normalize x to be between 0 and 1 for the daytime portion
      const normalizedX = (x - sunriseX) / (sunsetX - sunriseX)

      // Use a semicircle formula: y = 50 - 40 * sin(π * normalizedX)
      // This gives y=50 at normalizedX=0 and normalizedX=1, and y=10 at normalizedX=0.5
      return 50 - 40 * Math.sin(Math.PI * normalizedX)
    }
    // For nighttime
    else {
      // Determine if we're in the first half of night (sunset to midnight)
      // or second half (midnight to sunrise)
      let normalizedX

      if (x > sunsetX) {
        // From sunset to midnight or end of day
        if (midnightX > sunsetX) {
          normalizedX = (x - sunsetX) / (midnightX - sunsetX)
        } else {
          // Midnight is in the next day
          normalizedX = (x - sunsetX) / (100 - sunsetX + midnightX)
          if (normalizedX > 1) normalizedX = 1
        }
      } else {
        // From start of day or midnight to sunrise
        if (midnightX < sunriseX) {
          normalizedX = 1 - (x - midnightX) / (sunriseX - midnightX)
        } else {
          // Midnight is in the previous day
          normalizedX = 1 - (x + 100 - midnightX) / (sunriseX + 100 - midnightX)
          if (normalizedX < 0) normalizedX = 0
        }
      }

      // Use a semicircle formula for night: y = 50 + 40 * sin(π * normalizedX)
      // This gives y=50 at normalizedX=0 and normalizedX=1, and y=90 at normalizedX=0.5
      return 50 + 40 * Math.sin(Math.PI * normalizedX)
    }
  }

  // Calculate positions for all zmanim
  const positions = {
    current: {
      x: calculateTimePosition(currentTime),
      label: "Current Time",
    },
    alotHashachar: {
      x: calculateTimePosition(times.alotHashachar),
      label: "Alot Hashachar",
    },
    misheyakir: {
      x: calculateTimePosition(times.misheyakir),
      label: "Misheyakir",
    },
    sunrise: {
      x: calculateTimePosition(times.sunrise),
      label: "Sunrise",
    },
    sofZmanShma: {
      x: calculateTimePosition(times.sofZmanShma),
      label: "Sof Zman Shma",
    },
    sofZmanTfilla: {
      x: calculateTimePosition(times.sofZmanTfilla),
      label: "Sof Zman Tfilla",
    },
    chatzot: {
      x: calculateTimePosition(times.chatzot),
      label: "Chatzot",
    },
    minchaGedola: {
      x: calculateTimePosition(times.minchaGedola),
      label: "Mincha Gedola",
    },
    minchaKetana: {
      x: calculateTimePosition(times.minchaKetana),
      label: "Mincha Ketana",
    },
    plagHamincha: {
      x: calculateTimePosition(times.plagHamincha),
      label: "Plag Hamincha",
    },
    sunset: {
      x: calculateTimePosition(times.sunset),
      label: "Sunset",
    },
    tzeit: {
      x: calculateTimePosition(times.tzeit),
      label: "Tzeit Hakochavim",
    },
    tzeitTaanit: {
      x: calculateTimePosition(times.tzeitTaanit),
      label: "Tzeit Taanit",
    },
  }

  // Generate points for the sun path arc
  const generatePathPoints = () => {
    const points = []
    for (let i = 0; i <= 100; i += 1) {
      const x = i
      const y = getYPosition(i)
      points.push(`${x},${y}`)
    }
    return points.join(" ")
  }

  // Define colors for different zmanim markers
  const getMarkerColor = (zman: string) => {
    switch (zman) {
      case "sunrise":
      case "sunset":
        return "#f97316" // Orange
      case "alotHashachar":
      case "tzeit":
        return "#a855f7" // Purple
      case "chatzot":
        return "#fbbf24" // Yellow
      case "sofZmanShma":
      case "sofZmanTfilla":
        return "#06b6d4" // Cyan
      default:
        return "#94a3b8" // Slate
    }
  }

  // Determine which zmanim to label (to avoid overcrowding)
  const shouldLabelZman = (zman: string) => {
    return ["sunrise", "chatzot", "sunset", "alotHashachar", "tzeit"].includes(zman)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Sun className="h-5 w-5 mr-1 text-amber-500" />
            <span className="text-sm font-medium">Sunrise</span>
          </div>
          <p className="text-sm">{formatTime(times.sunrise)}</p>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Sun className="h-5 w-5 mr-1 text-yellow-500" />
            <span className="text-sm font-medium">Chatzot</span>
          </div>
          <p className="text-sm">{formatTime(times.chatzot)}</p>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Sun className="h-5 w-5 mr-1 text-amber-500" />
            <span className="text-sm font-medium">Sunset</span>
          </div>
          <p className="text-sm">{formatTime(times.sunset)}</p>
        </div>
      </div>

      <div className="relative h-64 w-full">
        <TooltipProvider>
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Sky background */}
            <defs>
              <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="50%" stopColor="#7dd3fc" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Sky background */}
            <rect x="0" y="0" width="100" height="100" fill="url(#skyGradient)" />

            {/* Stars (only in the night sky, bottom half) */}
            {Array.from({ length: 50 }).map((_, i) => (
              <circle
                key={i}
                cx={Math.random() * 100}
                cy={50 + Math.random() * 50}
                r={Math.random() * 0.3 + 0.1}
                fill="white"
                opacity={Math.random() * 0.8 + 0.2}
                className="animate-pulse"
                style={{ animationDelay: `${Math.random() * 3}s` }}
              />
            ))}

            {/* Horizon line */}
            <line x1="0" y1="50" x2="100" y2="50" stroke="#f8fafc" strokeWidth="0.5" />

            {/* Sun path (full arc) */}
            <polyline
              points={generatePathPoints()}
              fill="none"
              stroke="rgba(250, 204, 21, 0.3)"
              strokeWidth="0.5"
              strokeDasharray="1,1"
            />

            {/* Zmanim markers */}
            {Object.entries(positions).map(([key, value]) => {
              if (key === "current") return null // Skip current time marker here

              const x = value.x
              const y = getYPosition(x)
              const color = getMarkerColor(key)
              const showLabel = shouldLabelZman(key)

              return (
                <g key={key}>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <circle cx={x} cy={y} r={showLabel ? 1 : 0.7} fill={color} className="cursor-pointer" />
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p>
                        {value.label}: {formatTime(times[key])}
                      </p>
                    </TooltipContent>
                  </Tooltip>

                  {/* Vertical line to horizon */}
                  <line x1={x} y1={y} x2={x} y2="50" stroke={color} strokeWidth="0.3" strokeDasharray="1,1" />

                  {/* Labels for important zmanim */}
                  {showLabel && (
                    <text
                      x={x}
                      y={y < 50 ? y - 3 : y + 5}
                      textAnchor="middle"
                      fill={color}
                      fontSize="2"
                      fontWeight="bold"
                    >
                      {key === "alotHashachar" ? "Dawn" : key === "tzeit" ? "Nightfall" : value.label}
                    </text>
                  )}
                </g>
              )
            })}

            {/* Current time indicator */}
            <line
              x1={positions.current.x}
              y1="0"
              x2={positions.current.x}
              y2="100"
              stroke="rgba(255, 255, 255, 0.5)"
              strokeWidth="0.5"
              strokeDasharray="2,1"
            />

            {/* Current sun/moon position */}
            <circle
              cx={positions.current.x}
              cy={getYPosition(positions.current.x)}
              r="3"
              fill={isDaytime ? "#fbbf24" : "#f1f5f9"}
              filter={
                isDaytime
                  ? "drop-shadow(0 0 4px rgba(251, 191, 36, 0.7))"
                  : "drop-shadow(0 0 2px rgba(241, 245, 249, 0.5))"
              }
            >
              <animate attributeName="r" values="3;3.3;3" dur="3s" repeatCount="indefinite" />
            </circle>

            {/* Current time label */}
            <text
              x={positions.current.x}
              y={
                getYPosition(positions.current.x) < 50
                  ? getYPosition(positions.current.x) - 8
                  : getYPosition(positions.current.x) + 10
              }
              textAnchor="middle"
              fill="white"
              fontSize="3"
              fontWeight="bold"
            >
              {formatTime(currentTime)}
            </text>
          </svg>
        </TooltipProvider>

        {/* Legend */}
        <div className="absolute bottom-2 left-2 right-2 flex justify-between text-xs">
          <span>{formatTime(midnightBefore)}</span>
          <span>{formatTime(midnightAfter)}</span>
        </div>
      </div>

      <div className="flex items-center justify-center text-sm text-muted-foreground">
        <Info className="h-4 w-4 mr-2" />
        <p>Hover over markers to see zmanim details</p>
      </div>
    </div>
  )
}
