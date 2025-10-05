"use client"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Droplets, Sprout, Sun, Heart } from "lucide-react"

interface ActionPanelProps {
  farmData: {
    water: number
    nutrients: number
    soilHealth: number
    money: number
    cropHealth: number
    sustainability: number
  }
  onAction: (
    action: string,
    intensity: number,
    baseCost: number,
    waterChange: number,
    nutrientChange: number,
    healthChange: number,
    sustainabilityChange: number,
    soilHealthChange: number,
  ) => void
}

export default function ActionPanel({ farmData, onAction }: ActionPanelProps) {
  const actions = [
    {
      id: "water",
      title: "Water Crops",
      description: "Give your plants water",
      icon: Droplets,
      cost: 30,
      waterChange: 20,
      nutrientChange: 0,
      healthChange: 15,
      sustainabilityChange: 5,
      soilHealthChange: 2,
      color: "from-blue-400 to-blue-600",
      emoji: "💧",
    },
    {
      id: "fertilize",
      title: "Add Fertilizer",
      description: "Feed your soil nutrients",
      icon: Sprout,
      cost: 40,
      waterChange: 0,
      nutrientChange: 25,
      healthChange: 12,
      sustainabilityChange: 8,
      soilHealthChange: 10,
      color: "from-green-400 to-green-600",
      emoji: "🌱",
    },
    {
      id: "protect",
      title: "Protect Crops",
      description: "Keep plants healthy",
      icon: Heart,
      cost: 35,
      waterChange: 0,
      nutrientChange: 5,
      healthChange: 20,
      sustainabilityChange: 3,
      soilHealthChange: 5,
      color: "from-red-400 to-red-600",
      emoji: "❤️",
    },
    {
      id: "improve",
      title: "Improve Soil",
      description: "Make soil better",
      icon: Sun,
      cost: 50,
      waterChange: 5,
      nutrientChange: 10,
      healthChange: 8,
      sustainabilityChange: 15,
      soilHealthChange: 20,
      color: "from-amber-400 to-amber-600",
      emoji: "☀️",
    },
  ]

  const handleApply = (action: any) => {
    onAction(
      action.id,
      100, // Always 100% intensity for simplicity
      action.cost,
      action.waterChange,
      action.nutrientChange,
      action.healthChange,
      action.sustainabilityChange,
      action.soilHealthChange,
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {actions.map((action) => {
        const Icon = action.icon
        const canAfford = farmData.money >= action.cost

        return (
          <Card
            key={action.id}
            className={`relative overflow-hidden transition-all hover:scale-105 ${
              !canAfford ? "opacity-50" : "shadow-lg hover:shadow-xl"
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-10`} />
            <div className="relative p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-5xl">{action.emoji}</div>
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${action.color} flex items-center justify-center shadow-md`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-1">{action.title}</h3>
                <p className="text-sm text-muted-foreground">{action.description}</p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-green-700">${action.cost}</span>
                <Button
                  size="lg"
                  disabled={!canAfford}
                  onClick={() => handleApply(action)}
                  className={`font-bold shadow-md ${
                    canAfford
                      ? `bg-gradient-to-r ${action.color} hover:opacity-90 text-white`
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {!canAfford ? "Not Enough $" : "Use"}
                </Button>
              </div>

              {canAfford && (
                <div className="flex flex-wrap gap-2 text-xs font-semibold">
                  {action.healthChange > 0 && (
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full">
                      +{action.healthChange} Health
                    </span>
                  )}
                  {action.soilHealthChange > 0 && (
                    <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full">
                      +{action.soilHealthChange} Soil
                    </span>
                  )}
                </div>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
