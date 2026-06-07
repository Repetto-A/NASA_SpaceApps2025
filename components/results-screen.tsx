"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy, TrendingUp, Droplets, Leaf, DollarSign, Sprout } from "lucide-react"

interface ResultsScreenProps {
  farmData: {
    water: number
    nutrients: number
    money: number
    cropHealth: number
    sustainability: number
  }
  onPlayAgain: () => void
  onBackToHome: () => void
}

export default function ResultsScreen({ farmData, onPlayAgain, onBackToHome }: ResultsScreenProps) {
  const calculateYield = () => {
    const baseYield = 100
    const healthMultiplier = farmData.cropHealth / 100
    const sustainabilityBonus = farmData.sustainability > 70 ? 1.2 : 1
    return Math.round(baseYield * healthMultiplier * sustainabilityBonus)
  }

  const calculateRevenue = () => {
    return calculateYield() * 15
  }

  const calculateProfit = () => {
    return calculateRevenue() - (1000 - farmData.money)
  }

  const getPerformanceRating = () => {
    const avgScore = (farmData.cropHealth + farmData.sustainability) / 2
    if (avgScore >= 80) return { label: "Excellent", color: "text-primary", icon: "🌟" }
    if (avgScore >= 60) return { label: "Good", color: "text-chart-4", icon: "👍" }
    if (avgScore >= 40) return { label: "Fair", color: "text-accent", icon: "📈" }
    return { label: "Needs Improvement", color: "text-destructive", icon: "💪" }
  }

  const cropYield = calculateYield()
  const revenue = calculateRevenue()
  const profit = calculateProfit()
  const rating = getPerformanceRating()

  const insights = []

  if (farmData.sustainability >= 75) {
    insights.push({
      icon: Sprout,
      title: "Sustainability Champion!",
      description: "Your eco-friendly practices reduced water waste by 35% and improved soil health.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    })
  }

  if (farmData.cropHealth >= 80) {
    insights.push({
      icon: Leaf,
      title: "Healthy Crops",
      description: "Using NASA soil moisture data helped you achieve optimal crop health.",
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    })
  }

  if (farmData.water > 50) {
    insights.push({
      icon: Droplets,
      title: "Water Conservation",
      description: "Smart irrigation based on satellite data saved significant water resources.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    })
  }

  if (profit > 500) {
    insights.push({
      icon: DollarSign,
      title: "Profitable Farming",
      description: "Data-driven decisions led to higher yields and better profit margins.",
      color: "text-accent",
      bgColor: "bg-accent/10",
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-primary/10 via-background to-secondary/10">
      <div className="max-w-4xl w-full space-y-6">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4">
            <Trophy className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-balance">Harvest Complete!</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Here's how your sustainable farming practices performed
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card className="p-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">Crop Yield</p>
            <p className="text-4xl font-bold text-primary">{cropYield}</p>
            <p className="text-xs text-muted-foreground">bushels</p>
          </Card>

          <Card className="p-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">Revenue</p>
            <p className="text-4xl font-bold text-secondary">${revenue}</p>
            <p className="text-xs text-muted-foreground">from harvest</p>
          </Card>

          <Card className="p-6 text-center space-y-2">
            <p className="text-sm text-muted-foreground">Net Profit</p>
            <p className={`text-4xl font-bold ${profit > 0 ? "text-primary" : "text-destructive"}`}>${profit}</p>
            <p className="text-xs text-muted-foreground">after expenses</p>
          </Card>
        </div>

        <Card className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Performance Rating</h2>
            <div className={`flex items-center gap-2 ${rating.color}`}>
              <span className="text-2xl">{rating.icon}</span>
              <span className="text-xl font-bold">{rating.label}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Crop Health</span>
                <span className="font-semibold">{farmData.cropHealth}%</span>
              </div>
              <Progress value={farmData.cropHealth} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Environmental Sustainability</span>
                <span className="font-semibold">{farmData.sustainability}%</span>
              </div>
              <Progress value={farmData.sustainability} className="h-2" />
            </div>
          </div>
        </Card>

        {insights.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Key Insights</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {insights.map((insight, i) => {
                const Icon = insight.icon
                return (
                  <Card key={i} className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg ${insight.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${insight.color}`} />
                      </div>
                      <h3 className="font-semibold">{insight.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{insight.description}</p>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        <Card className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">Did You Know?</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Farmers who use NASA satellite data for irrigation decisions can reduce water usage by up to 30% while
                maintaining or even improving crop yields. This helps conserve precious water resources and creates a
                more sustainable future for agriculture!
              </p>
            </div>
          </div>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={onPlayAgain} className="px-8">
            Play Another Season
          </Button>
          <Button size="lg" variant="outline" onClick={onBackToHome} className="px-8 bg-transparent">
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
