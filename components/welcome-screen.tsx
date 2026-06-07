"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sprout, Cloud, Droplets, TrendingUp } from "lucide-react"

interface WelcomeScreenProps {
  onStart: () => void
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-b from-secondary/20 via-background to-primary/10">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4">
            <Sprout className="w-4 h-4" />
            Powered by NASA Open Data
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
            Farming the
            <span className="text-primary"> Future</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Learn sustainable agriculture through real climate data. Make smart decisions, grow healthy crops, and
            protect our planet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <Card className="p-6 space-y-3 border-2 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
              <Cloud className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-lg">Real Climate Data</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Use actual NASA satellite data to make informed farming decisions
            </p>
          </Card>

          <Card className="p-6 space-y-3 border-2 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg">Smart Irrigation</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Learn how soil moisture data helps conserve water resources
            </p>
          </Card>

          <Card className="p-6 space-y-3 border-2 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-lg">Grow Sustainably</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Balance crop yield with environmental impact for a better future
            </p>
          </Card>
        </div>

        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={onStart}
            className="text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Start Your Farm
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          No technical knowledge required • Fun for all ages • Learn by doing
        </p>
      </div>
    </div>
  )
}
