import { Card } from "@/components/ui/card"
import { Cloud, CloudRain, Sun, Wind, Droplets } from "lucide-react"

export default function WeatherPanel() {
  const forecast = [
    { day: "Mon", icon: Sun, temp: 28, rain: 0 },
    { day: "Tue", icon: Sun, temp: 29, rain: 0 },
    { day: "Wed", icon: Cloud, temp: 26, rain: 20 },
    { day: "Thu", icon: CloudRain, temp: 24, rain: 80 },
    { day: "Fri", icon: Cloud, temp: 25, rain: 30 },
  ]

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Weather Forecast</h2>
          <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">NASA Data</div>
        </div>

        <div className="space-y-3">
          {forecast.map((day, i) => {
            const Icon = day.icon
            return (
              <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium w-10">{day.day}</span>
                  <Icon className="w-5 h-5 text-secondary" />
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-medium">{day.temp}°C</span>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Droplets className="w-4 h-4" />
                    <span>{day.rain}%</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="bg-secondary/10 rounded-lg p-3 space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Wind className="w-4 h-4 text-secondary" />
            <span className="font-medium">Tip:</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Rain expected Thursday! You can reduce irrigation to save water and money.
          </p>
        </div>
      </div>
    </Card>
  )
}
