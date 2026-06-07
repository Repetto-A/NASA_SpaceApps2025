"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Award, AlertTriangle, Leaf, Droplets, DollarSign, Sprout, X } from "lucide-react"

interface SeasonReportProps {
  farmData: any
  initialData: any
  onClose: () => void
  onContinue: () => void
}

export default function SeasonReport({ farmData, initialData, onClose, onContinue }: SeasonReportProps) {
  const calculateChange = (current: number, initial: number) => {
    const change = current - initial
    const percentage = ((change / initial) * 100).toFixed(1)
    return { change, percentage, isPositive: change >= 0 }
  }

  const soilHealthChange = calculateChange(farmData.soilHealth, initialData.soilHealth)
  const sustainabilityChange = calculateChange(farmData.sustainability, initialData.sustainability)
  const moneyChange = calculateChange(farmData.money, initialData.money)
  const nutrientChange = calculateChange(farmData.nutrients, initialData.nutrients)

  const getPerformanceGrade = () => {
    const avgScore = (farmData.soilHealth + farmData.sustainability + farmData.cropHealth) / 3
    if (avgScore >= 80) return { grade: "A", color: "text-green-600", message: "Excellent sustainable farming!" }
    if (avgScore >= 65) return { grade: "B", color: "text-blue-600", message: "Good progress toward sustainability" }
    if (avgScore >= 50) return { grade: "C", color: "text-yellow-600", message: "Room for improvement" }
    return { grade: "D", color: "text-red-600", message: "Critical: Unsustainable practices" }
  }

  const performance = getPerformanceGrade()

  const achievements = []
  if (farmData.soilHealth > initialData.soilHealth + 20) {
    achievements.push({ title: "Soil Steward", description: "Significantly improved soil health" })
  }
  if (farmData.sustainability > 80) {
    achievements.push({ title: "Eco Champion", description: "Maintained high sustainability" })
  }
  if (farmData.money > initialData.money) {
    achievements.push({ title: "Profitable Farmer", description: "Increased farm profitability" })
  }
  if (farmData.water > 70 && farmData.nutrients > 70) {
    achievements.push({ title: "Resource Manager", description: "Excellent resource management" })
  }

  const recommendations = []
  if (farmData.soilHealth < 50) {
    recommendations.push({
      icon: Leaf,
      title: "Improve Soil Health",
      description: "Add organic fertilizer and consider cover crops to rebuild soil structure and microbial life.",
    })
  }
  if (farmData.sustainability < 60) {
    recommendations.push({
      icon: Sprout,
      title: "Increase Sustainability",
      description: "Reduce chemical inputs, implement crop rotation, and use precision agriculture techniques.",
    })
  }
  if (farmData.water < 40) {
    recommendations.push({
      icon: Droplets,
      title: "Water Management",
      description: "Invest in efficient irrigation systems like drip irrigation to conserve water resources.",
    })
  }
  if (farmData.nutrients < 40) {
    recommendations.push({
      icon: Sprout,
      title: "Nutrient Management",
      description: "Use split nitrogen applications and soil testing to optimize fertilizer efficiency.",
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background">
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold">Season Report</h2>
              <p className="text-muted-foreground mt-1">Your farming performance summary</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-accent/5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Overall Performance</h3>
                <div className={`text-5xl font-bold ${performance.color}`}>{performance.grade}</div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{performance.message}</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Soil Health</span>
                    <span className="font-medium">{farmData.soilHealth}%</span>
                  </div>
                  <Progress value={farmData.soilHealth} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Sustainability</span>
                    <span className="font-medium">{farmData.sustainability}%</span>
                  </div>
                  <Progress value={farmData.sustainability} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Crop Health</span>
                    <span className="font-medium">{farmData.cropHealth}%</span>
                  </div>
                  <Progress value={farmData.cropHealth} className="h-2" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-accent/5">
              <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Leaf className="h-5 w-5 text-green-600" />
                    <span className="text-sm">Soil Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {soilHealthChange.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${soilHealthChange.isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {soilHealthChange.isPositive ? "+" : ""}
                      {soilHealthChange.percentage}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sprout className="h-5 w-5 text-blue-600" />
                    <span className="text-sm">Sustainability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {sustainabilityChange.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${sustainabilityChange.isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {sustainabilityChange.isPositive ? "+" : ""}
                      {sustainabilityChange.percentage}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-yellow-600" />
                    <span className="text-sm">Budget</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {moneyChange.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${moneyChange.isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {moneyChange.isPositive ? "+" : ""}${Math.abs(moneyChange.change)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-cyan-600" />
                    <span className="text-sm">Soil Nutrients</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {nutrientChange.isPositive ? (
                      <TrendingUp className="h-4 w-4 text-green-600" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${nutrientChange.isPositive ? "text-green-600" : "text-red-600"}`}
                    >
                      {nutrientChange.isPositive ? "+" : ""}
                      {nutrientChange.percentage}%
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {achievements.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-600" />
                Achievements Unlocked
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {achievements.map((achievement, i) => (
                  <Card key={i} className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200">
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">{achievement.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {recommendations.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-600" />
                Recommendations for Next Season
              </h3>
              <div className="space-y-3">
                {recommendations.map((rec, i) => (
                  <Card key={i} className="p-4 bg-orange-50 dark:bg-orange-950/20 border-orange-200">
                    <div className="flex items-start gap-3">
                      <rec.icon className="h-5 w-5 text-orange-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-sm">{rec.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <Card className="p-4 bg-blue-50 dark:bg-blue-950/20 border-blue-200">
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-blue-600" />
              Educational Insight
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Sustainable agriculture balances productivity with environmental stewardship. Key practices include crop
              rotation to prevent soil depletion, precision nutrient management to reduce waste, efficient irrigation to
              conserve water, and maintaining soil health through organic matter. NASA satellite data helps farmers
              monitor crop health, soil moisture, and environmental conditions to make informed decisions that benefit
              both their farm and the planet.
            </p>
          </Card>

          <div className="flex gap-3 pt-4">
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Review Farm
            </Button>
            <Button onClick={onContinue} className="flex-1">
              Continue to Next Season
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
