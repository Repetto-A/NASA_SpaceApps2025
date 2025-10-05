"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Leaf, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface NitrogenManagementProps {
  money: number
  currentStage: string
  onApply: (timing: string, amount: number, cost: number) => void
}

export default function NitrogenManagement({ money, currentStage, onApply }: NitrogenManagementProps) {
  const [amounts, setAmounts] = useState({
    base: 30,
    tillering: 40,
    flowering: 30,
  })

  const timings = [
    {
      id: "base",
      name: "Base Application",
      stage: "Planting",
      efficiency: 0.7,
      costPerUnit: 1.2,
      description: "Applied at planting. Lower efficiency due to leaching risk.",
      optimal: currentStage === "Germination" || currentStage === "Seedling",
    },
    {
      id: "tillering",
      name: "Tillering Stage",
      stage: "Tillering/V6",
      efficiency: 0.9,
      costPerUnit: 1.0,
      description: "Applied during active growth. Highest efficiency and crop uptake.",
      optimal: currentStage === "Tillering" || currentStage === "V6-V8",
    },
    {
      id: "flowering",
      name: "Flowering/Grain Fill",
      stage: "Flowering/R1",
      efficiency: 0.75,
      costPerUnit: 1.1,
      description: "Applied during reproductive stage. Good for grain quality.",
      optimal: currentStage === "Flowering" || currentStage === "R1-R3",
    },
  ]

  const handleApply = (timing: any) => {
    const amount = amounts[timing.id as keyof typeof amounts]
    const cost = Math.round(amount * timing.costPerUnit)
    onApply(timing.id, amount, cost)
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Nitrogen Split Application</h3>
            <p className="text-sm text-muted-foreground">
              Apply nitrogen at optimal growth stages for maximum efficiency
            </p>
          </div>
          <Leaf className="w-6 h-6 text-green-600" />
        </div>

        <div className="space-y-3">
          {timings.map((timing) => {
            const amount = amounts[timing.id as keyof typeof amounts]
            const cost = Math.round(amount * timing.costPerUnit)
            const canAfford = money >= cost
            const effectiveAmount = Math.round(amount * timing.efficiency)

            return (
              <Card key={timing.id} className={`p-4 space-y-3 ${timing.optimal ? "border-green-500 border-2" : ""}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm">{timing.name}</h4>
                      {timing.optimal && (
                        <Badge variant="default" className="bg-green-600 text-xs">
                          Optimal Now
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">Stage: {timing.stage}</p>
                    <p className="text-xs text-muted-foreground">{timing.description}</p>
                  </div>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-7 w-7">
                          <Info className="w-4 h-4 text-muted-foreground" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p className="text-sm leading-relaxed">
                          Efficiency: {(timing.efficiency * 100).toFixed(0)}% - Only {effectiveAmount}kg of {amount}kg
                          applied will be used by crops. Split application reduces waste and environmental impact.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Amount (kg/ha)</span>
                    <span className="font-bold">${cost}</span>
                  </div>
                  <Slider
                    value={[amount]}
                    onValueChange={(value) => setAmounts({ ...amounts, [timing.id]: value[0] })}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{amount} kg/ha</span>
                    <span className="text-green-600 font-medium">Effective: {effectiveAmount} kg/ha</span>
                  </div>
                </div>

                <Button
                  size="sm"
                  className="w-full"
                  disabled={!canAfford || amount === 0}
                  onClick={() => handleApply(timing)}
                  variant={timing.optimal ? "default" : "outline"}
                >
                  {!canAfford ? "Not Enough Budget" : amount === 0 ? "Set Amount" : "Apply Nitrogen"}
                </Button>
              </Card>
            )
          })}
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-xs text-blue-900 leading-relaxed">
            <strong>NASA Insight:</strong> Split nitrogen application based on crop growth stages reduces leaching by
            30-40% and improves nitrogen use efficiency. Satellite data helps identify optimal timing.
          </p>
        </div>
      </div>
    </Card>
  )
}
