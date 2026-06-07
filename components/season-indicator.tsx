"use client"

import { Card } from "@/components/ui/card"
import { SEASONS, type Season } from "@/types/crops"
import { Sun, Leaf, Snowflake } from "lucide-react"

interface SeasonIndicatorProps {
  currentSeason: Season
  turn: number
}

const seasonIcons = {
  spring: Leaf,
  summer: Sun,
  autumn: Leaf,
  winter: Snowflake,
}

const seasonColors = {
  spring: "text-green-600 bg-green-50 border-green-200",
  summer: "text-orange-600 bg-orange-50 border-orange-200",
  autumn: "text-amber-600 bg-amber-50 border-amber-200",
  winter: "text-blue-600 bg-blue-50 border-blue-200",
}

export default function SeasonIndicator({ currentSeason, turn }: SeasonIndicatorProps) {
  const season = SEASONS[currentSeason]
  const Icon = seasonIcons[currentSeason]

  return (
    <Card className={`p-4 border-2 ${seasonColors[currentSeason]}`}>
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-white p-2">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">{season.name}</h3>
            <span className="text-sm font-medium">{season.months}</span>
          </div>
          <p className="text-sm opacity-90">{season.description}</p>
        </div>
      </div>
    </Card>
  )
}
