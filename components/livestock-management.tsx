"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Beef, AlertTriangle, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface LivestockManagementProps {
  money: number
  temperature: number
  humidity: number
  onManage: (action: string, intensity: number, cost: number) => void
}

export default function LivestockManagement({ money, temperature, humidity, onManage }: LivestockManagementProps) {
  const [feedIntensity, setFeedIntensity] = useState(50)
  const [shelterIntensity, setShelterIntensity] = useState(50)

  // Calculate Temperature-Humidity Index (THI)
  const thi = temperature - (0.55 - 0.0055 * humidity) * (temperature - 58)
  const heatStress = thi > 72 ? "High" : thi > 68 ? "Moderate" : "None"
  const heatStressColor = thi > 72 ? "text-red-600" : thi > 68 ? "text-amber-600" : "text-green-600"

  const actions = [
    {
      id: "feed",
      name: "Supplemental Feed",
      description: "Provide additional nutrition for livestock",
      baseCost: 60,
      intensity: feedIntensity,
      setIntensity: setFeedIntensity,
      benefits: "Improves livestock health and productivity. Integrates manure back into soil.",
      icon: "🌾",
    },
    {
      id: "shelter",
      name: "Shade & Shelter",
      description: "Protect livestock from heat stress",
      baseCost: 40,
      intensity: shelterIntensity,
      setIntensity: setShelterIntensity,
      benefits: "Reduces heat stress. Critical when THI > 72. Improves animal welfare.",
      icon: "🏠",
      critical: thi > 72,
    },
  ]

  const handleApply = (action: any) => {
    const cost = Math.round(action.baseCost * (action.intensity / 100))
    onManage(action.id, action.intensity, cost)
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Livestock Integration</h3>
            <p className="text-sm text-muted-foreground">Manage livestock for integrated crop-livestock systems</p>
          </div>
          <Beef className="w-6 h-6 text-amber-600" />
        </div>

        {/* THI Display */}
        <Card className={`p-4 ${thi > 72 ? "border-red-500 border-2 bg-red-50" : "bg-muted"}`}>
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold text-sm">Temperature-Humidity Index (THI)</h4>
              <p className="text-xs text-muted-foreground">Measures heat stress on livestock</p>
            </div>
            {thi > 72 && <AlertTriangle className="w-5 h-5 text-red-600" />}
          </div>
          <div className="flex items-center gap-4">
            <div className="text-3xl font-bold">{thi.toFixed(1)}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Heat Stress Level</span>
                <Badge variant={thi > 72 ? "destructive" : thi > 68 ? "default" : "secondary"}>{heatStress}</Badge>
              </div>
              <div className="text-xs text-muted-foreground">
                Temp: {temperature}°F | Humidity: {humidity}%
              </div>
            </div>
          </div>
          {thi > 72 && (
            <div className="mt-3 bg-red-100 p-2 rounded">
              <p className="text-xs text-red-900 font-medium">
                Critical heat stress! Provide shade and shelter immediately to prevent livestock losses.
              </p>
            </div>
          )}
        </Card>

        {/* Livestock Actions */}
        <div className="space-y-3">
          {actions.map((action) => {
            const cost = Math.round(action.baseCost * (action.intensity / 100))
            const canAfford = money >= cost

            return (
              <Card key={action.id} className={`p-4 space-y-3 ${action.critical ? "border-red-500 border-2" : ""}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-2xl">{action.icon}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{action.name}</h4>
                        {action.critical && (
                          <Badge variant="destructive" className="text-xs">
                            Critical
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm leading-relaxed">{action.benefits}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Intensity</span>
                    <span className="font-bold">${cost}</span>
                  </div>
                  <Slider
                    value={[action.intensity]}
                    onValueChange={(value) => action.setIntensity(value[0])}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span className="font-medium text-foreground">{action.intensity}%</span>
                    <span>100%</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  className="w-full"
                  disabled={!canAfford || action.intensity === 0}
                  onClick={() => handleApply(action)}
                  variant={action.critical ? "destructive" : "default"}
                >
                  {!canAfford ? "Not Enough Budget" : action.intensity === 0 ? "Set Intensity" : "Apply"}
                </Button>
              </Card>
            )
          })}
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-xs text-blue-900 leading-relaxed">
            <strong>NASA Insight:</strong> Integrated crop-livestock systems improve soil health through manure
            application and reduce synthetic fertilizer needs by 30-50%. THI monitoring helps prevent heat stress
            losses.
          </p>
        </div>
      </div>
    </Card>
  )
}
