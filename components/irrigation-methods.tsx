"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Droplets, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface IrrigationMethodsProps {
  money: number
  waterNeeded: number
  onApply: (method: string, amount: number, cost: number, efficiency: number) => void
}

export default function IrrigationMethods({ money, waterNeeded, onApply }: IrrigationMethodsProps) {
  const [selectedMethod, setSelectedMethod] = useState("sprinkler")
  const [amount, setAmount] = useState(50)

  const methods = [
    {
      id: "flood",
      name: "Flood Irrigation",
      efficiency: 0.5,
      costPerMM: 0.8,
      description: "Traditional method. Low cost but wastes 50% of water.",
      sustainability: -15,
      icon: "🌊",
    },
    {
      id: "sprinkler",
      name: "Sprinkler System",
      efficiency: 0.75,
      costPerMM: 1.2,
      description: "Moderate efficiency. Good balance of cost and water savings.",
      sustainability: 0,
      icon: "💧",
    },
    {
      id: "drip",
      name: "Drip Irrigation",
      efficiency: 0.95,
      costPerMM: 1.8,
      description: "Highest efficiency. Delivers water directly to roots with minimal waste.",
      sustainability: 20,
      icon: "💦",
    },
  ]

  const currentMethod = methods.find((m) => m.id === selectedMethod)!
  const cost = Math.round(amount * currentMethod.costPerMM)
  const effectiveWater = Math.round(amount * currentMethod.efficiency)
  const wastedWater = amount - effectiveWater
  const canAfford = money >= cost

  const handleApply = () => {
    onApply(selectedMethod, amount, cost, currentMethod.efficiency)
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Irrigation Method</h3>
            <p className="text-sm text-muted-foreground">Choose irrigation system based on efficiency and budget</p>
          </div>
          <Droplets className="w-6 h-6 text-blue-600" />
        </div>

        <RadioGroup value={selectedMethod} onValueChange={setSelectedMethod}>
          <div className="space-y-3">
            {methods.map((method) => (
              <Card
                key={method.id}
                className={`p-4 cursor-pointer transition-all ${
                  selectedMethod === method.id ? "border-blue-500 border-2 bg-blue-50" : ""
                }`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value={method.id} id={method.id} className="mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{method.icon}</span>
                      <Label htmlFor={method.id} className="font-semibold cursor-pointer">
                        {method.name}
                      </Label>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 -mt-1">
                              <Info className="w-3 h-3 text-muted-foreground" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-xs">
                            <p className="text-sm leading-relaxed">
                              Water efficiency: {(method.efficiency * 100).toFixed(0)}% - Cost: $
                              {method.costPerMM.toFixed(1)}/mm
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{method.description}</p>
                    <div className="flex gap-3 text-xs">
                      <span className="text-blue-600 font-medium">
                        Efficiency: {(method.efficiency * 100).toFixed(0)}%
                      </span>
                      <span className="text-amber-600 font-medium">Cost: ${method.costPerMM.toFixed(1)}/mm</span>
                      {method.sustainability !== 0 && (
                        <span className={method.sustainability > 0 ? "text-green-600" : "text-red-600"}>
                          {method.sustainability > 0 ? "+" : ""}
                          {method.sustainability} sustainability
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </RadioGroup>

        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Water Amount (mm)</span>
            <span className="font-bold text-lg">${cost}</span>
          </div>
          <Slider
            value={[amount]}
            onValueChange={(value) => setAmount(value[0])}
            max={100}
            step={5}
            className="w-full"
          />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{amount} mm applied</span>
            <span className="text-green-600 font-medium">{effectiveWater} mm effective</span>
            <span className="text-red-600">{wastedWater} mm wasted</span>
          </div>
        </div>

        <div className="bg-amber-50 p-3 rounded-lg space-y-1">
          <p className="text-xs text-amber-900">
            <strong>Water Needed:</strong> {waterNeeded} mm
          </p>
          <p className="text-xs text-amber-900">
            {effectiveWater >= waterNeeded ? (
              <span className="text-green-700 font-medium">Sufficient water for crop needs</span>
            ) : (
              <span className="text-red-700 font-medium">
                Insufficient - need {waterNeeded - effectiveWater} mm more effective water
              </span>
            )}
          </p>
        </div>

        <Button size="sm" className="w-full" disabled={!canAfford || amount === 0} onClick={handleApply}>
          {!canAfford ? "Not Enough Budget" : amount === 0 ? "Set Amount" : "Apply Irrigation"}
        </Button>

        <div className="bg-blue-50 p-3 rounded-lg">
          <p className="text-xs text-blue-900 leading-relaxed">
            <strong>NASA Insight:</strong> Drip irrigation guided by satellite soil moisture data can reduce water use
            by 40-60% while maintaining yields. SMAP satellite provides soil moisture at 9km resolution.
          </p>
        </div>
      </div>
    </Card>
  )
}
