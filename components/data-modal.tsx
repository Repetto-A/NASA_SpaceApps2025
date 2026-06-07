"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { X, TrendingUp, TrendingDown, Satellite, Droplets, Thermometer, Wind } from "lucide-react"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface DataModalProps {
  onClose: () => void
  regionName?: string
  currentSeason?: string
}

export default function DataModal({ onClose, regionName = "Pampas", currentSeason = "spring" }: DataModalProps) {
  const [selectedTab, setSelectedTab] = useState("ndvi")

  const ndviHistoricalData = [
    { week: "W1", ndvi: 0.32, healthy: 0.32, stressed: 0 },
    { week: "W2", ndvi: 0.41, healthy: 0.41, stressed: 0 },
    { week: "W3", ndvi: 0.48, healthy: 0.45, stressed: 0.03 },
    { week: "W4", ndvi: 0.55, healthy: 0.52, stressed: 0.03 },
    { week: "W5", ndvi: 0.62, healthy: 0.58, stressed: 0.04 },
    { week: "W6", ndvi: 0.68, healthy: 0.65, stressed: 0.03 },
    { week: "W7", ndvi: 0.71, healthy: 0.68, stressed: 0.03 },
    { week: "W8", ndvi: 0.74, healthy: 0.72, stressed: 0.02 },
  ]

  const soilMoistureData = [
    { day: "Mon", moisture: 38, optimal: 50, critical: 25 },
    { day: "Tue", moisture: 35, optimal: 50, critical: 25 },
    { day: "Wed", moisture: 42, optimal: 50, critical: 25 },
    { day: "Thu", moisture: 68, optimal: 50, critical: 25 },
    { day: "Fri", moisture: 61, optimal: 50, critical: 25 },
    { day: "Sat", moisture: 54, optimal: 50, critical: 25 },
    { day: "Sun", moisture: 48, optimal: 50, critical: 25 },
  ]

  const temperatureData = [
    { day: "Mon", temp: 24, maxStress: 35, minStress: 10 },
    { day: "Tue", temp: 26, maxStress: 35, minStress: 10 },
    { day: "Wed", temp: 28, maxStress: 35, minStress: 10 },
    { day: "Thu", temp: 22, maxStress: 35, minStress: 10 },
    { day: "Fri", temp: 25, maxStress: 35, minStress: 10 },
    { day: "Sat", temp: 27, maxStress: 35, minStress: 10 },
    { day: "Sun", temp: 29, maxStress: 35, minStress: 10 },
  ]

  const rainfallData = [
    { month: "Sep", actual: 45, forecast: 48, historical: 52 },
    { month: "Oct", actual: 62, forecast: 58, historical: 65 },
    { month: "Nov", actual: 0, forecast: 72, historical: 68 },
    { month: "Dec", actual: 0, forecast: 85, historical: 78 },
    { month: "Jan", actual: 0, forecast: 92, historical: 88 },
    { month: "Feb", actual: 0, forecast: 78, historical: 82 },
  ]

  const currentNDVI = ndviHistoricalData[ndviHistoricalData.length - 1].ndvi
  const ndviTrend = currentNDVI - ndviHistoricalData[0].ndvi
  const ndviStatus =
    currentNDVI >= 0.7 ? "Excellent" : currentNDVI >= 0.5 ? "Good" : currentNDVI >= 0.3 ? "Fair" : "Poor"

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-5xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Satellite className="w-6 h-6 text-primary" />
              NASA Satellite Data
            </h2>
            <p className="text-sm text-muted-foreground">
              Real-time observations for {regionName} • {currentSeason} season
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="ndvi">NDVI</TabsTrigger>
              <TabsTrigger value="moisture">Soil Moisture</TabsTrigger>
              <TabsTrigger value="weather">Weather</TabsTrigger>
              <TabsTrigger value="forecast">Forecast</TabsTrigger>
            </TabsList>

            <TabsContent value="ndvi" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-green-900">Current NDVI</h4>
                    <Satellite className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-green-900">{currentNDVI.toFixed(2)}</p>
                  <p className="text-sm text-green-700 mt-1">{ndviStatus} vegetation health</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-blue-900">8-Week Trend</h4>
                    {ndviTrend > 0 ? (
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <p className="text-3xl font-bold text-blue-900">+{(ndviTrend * 100).toFixed(0)}%</p>
                  <p className="text-sm text-blue-700 mt-1">Improving steadily</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-amber-900">Data Source</h4>
                    <Satellite className="w-5 h-5 text-amber-600" />
                  </div>
                  <p className="text-lg font-bold text-amber-900">Landsat 8/9</p>
                  <p className="text-sm text-amber-700 mt-1">16-day revisit • 30m resolution</p>
                </Card>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Vegetation Health Progression</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    MODIS & Landsat satellite data • Updated every 8 days
                  </p>
                </div>

                <ChartContainer
                  config={{
                    healthy: {
                      label: "Healthy Vegetation",
                      color: "hsl(142, 76%, 36%)",
                    },
                    stressed: {
                      label: "Stressed Areas",
                      color: "hsl(48, 96%, 53%)",
                    },
                  }}
                  className="h-[280px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ndviHistoricalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis domain={[0, 1]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="healthy"
                        stackId="1"
                        stroke="hsl(142, 76%, 36%)"
                        fill="hsl(142, 76%, 36%)"
                        fillOpacity={0.6}
                      />
                      <Area
                        type="monotone"
                        dataKey="stressed"
                        stackId="1"
                        stroke="hsl(48, 96%, 53%)"
                        fill="hsl(48, 96%, 53%)"
                        fillOpacity={0.6}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <Satellite className="w-4 h-4" />
                    What is NDVI?
                  </h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    NDVI measures how much red and near-infrared light plants reflect. Healthy plants absorb red light
                    for photosynthesis and reflect infrared. Values range from -1 to +1, with higher values indicating
                    healthier, denser vegetation.
                  </p>
                </Card>

                <Card className="p-4 bg-green-50 border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Actionable Insights</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>✓ Your crops show excellent growth trajectory</li>
                    <li>✓ 3% of plots show early stress - check irrigation</li>
                    <li>✓ Continue current management practices</li>
                    <li>✓ Peak NDVI expected in 2-3 weeks</li>
                  </ul>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="moisture" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-blue-900">Current Moisture</h4>
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-3xl font-bold text-blue-900">48%</p>
                  <p className="text-sm text-blue-700 mt-1">Near optimal range</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-green-900">Status</h4>
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-lg font-bold text-green-900">Good</p>
                  <p className="text-sm text-green-700 mt-1">No irrigation needed today</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-purple-900">Data Source</h4>
                    <Satellite className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-lg font-bold text-purple-900">SMAP</p>
                  <p className="text-sm text-purple-700 mt-1">2-3 day revisit • 9km resolution</p>
                </Card>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">7-Day Soil Moisture Trend</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    NASA SMAP satellite • Root zone moisture (0-100cm depth)
                  </p>
                </div>

                <ChartContainer
                  config={{
                    moisture: {
                      label: "Soil Moisture",
                      color: "hsl(217, 91%, 60%)",
                    },
                    optimal: {
                      label: "Optimal Range",
                      color: "hsl(142, 76%, 36%)",
                    },
                    critical: {
                      label: "Critical Level",
                      color: "hsl(0, 84%, 60%)",
                    },
                  }}
                  className="h-[280px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={soilMoistureData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis domain={[0, 100]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="optimal"
                        stroke="hsl(142, 76%, 36%)"
                        strokeDasharray="5 5"
                        strokeWidth={1}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="critical"
                        stroke="hsl(0, 84%, 60%)"
                        strokeDasharray="5 5"
                        strokeWidth={1}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="moisture"
                        stroke="hsl(217, 91%, 60%)"
                        strokeWidth={3}
                        dot={{ fill: "hsl(217, 91%, 60%)", r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    How SMAP Works
                  </h4>
                  <p className="text-sm text-blue-800 leading-relaxed">
                    NASA's SMAP satellite uses radar to measure soil moisture from space. It detects water content in
                    the top meter of soil by measuring how much microwave radiation the ground emits and reflects.
                  </p>
                </Card>

                <Card className="p-4 bg-green-50 border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Water Management Tips</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>✓ Thursday's rain boosted moisture by 26%</li>
                    <li>✓ Skip irrigation for next 2-3 days</li>
                    <li>✓ Save approximately $45 in water costs</li>
                    <li>✓ Monitor for dry-down by Tuesday</li>
                  </ul>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="weather" className="space-y-6">
              <div className="grid md:grid-cols-4 gap-4">
                <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-orange-900">Temperature</h4>
                    <Thermometer className="w-5 h-5 text-orange-600" />
                  </div>
                  <p className="text-3xl font-bold text-orange-900">27°C</p>
                  <p className="text-sm text-orange-700 mt-1">Optimal range</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-blue-900">Humidity</h4>
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-3xl font-bold text-blue-900">62%</p>
                  <p className="text-sm text-blue-700 mt-1">Good for crops</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-sky-50 to-sky-100 border-sky-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-sky-900">Wind Speed</h4>
                    <Wind className="w-5 h-5 text-sky-600" />
                  </div>
                  <p className="text-3xl font-bold text-sky-900">12 km/h</p>
                  <p className="text-sm text-sky-700 mt-1">Light breeze</p>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-purple-900">UV Index</h4>
                    <Satellite className="w-5 h-5 text-purple-600" />
                  </div>
                  <p className="text-3xl font-bold text-purple-900">7</p>
                  <p className="text-sm text-purple-700 mt-1">High exposure</p>
                </Card>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">7-Day Temperature Trend</h3>
                  <p className="text-sm text-muted-foreground mb-4">GPM & MODIS satellite data • Daily updates</p>
                </div>

                <ChartContainer
                  config={{
                    temp: {
                      label: "Temperature (°C)",
                      color: "hsl(25, 95%, 53%)",
                    },
                  }}
                  className="h-[280px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={temperatureData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis domain={[0, 40]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Area
                        type="monotone"
                        dataKey="temp"
                        stroke="hsl(25, 95%, 53%)"
                        fill="hsl(25, 95%, 53%)"
                        fillOpacity={0.3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <Card className="p-4 bg-amber-50 border-amber-200">
                <h4 className="font-semibold text-amber-900 mb-2">Heat Stress Alert</h4>
                <p className="text-sm text-amber-800 leading-relaxed">
                  Temperatures are within optimal range (20-30°C) for most crops. If temperatures exceed 35°C, consider
                  increasing irrigation frequency to prevent heat stress during critical growth stages.
                </p>
              </Card>
            </TabsContent>

            <TabsContent value="forecast" className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">6-Month Rainfall Forecast</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    GPM satellite data • Compared with 10-year historical average
                  </p>
                </div>

                <ChartContainer
                  config={{
                    actual: {
                      label: "Actual Rainfall",
                      color: "hsl(217, 91%, 60%)",
                    },
                    forecast: {
                      label: "Forecast",
                      color: "hsl(142, 76%, 36%)",
                    },
                    historical: {
                      label: "Historical Avg",
                      color: "hsl(0, 0%, 60%)",
                    },
                  }}
                  className="h-[280px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rainfallData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="actual" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="forecast" fill="hsl(142, 76%, 36%)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="historical" fill="hsl(0, 0%, 60%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Card className="p-4 bg-green-50 border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Seasonal Outlook</h4>
                  <ul className="text-sm text-green-800 space-y-2">
                    <li>
                      <strong>November-January:</strong> Above-average rainfall expected (+8%)
                    </li>
                    <li>
                      <strong>Peak Season:</strong> January shows highest precipitation (92mm)
                    </li>
                    <li>
                      <strong>Planning:</strong> Reduce irrigation budget by 15% for summer months
                    </li>
                  </ul>
                </Card>

                <Card className="p-4 bg-blue-50 border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Cost Savings Opportunity</h4>
                  <p className="text-sm text-blue-800 leading-relaxed mb-3">
                    Based on forecast data, you can save approximately <strong>$180-220</strong> in irrigation costs
                    over the next 6 months by timing your water use with natural rainfall patterns.
                  </p>
                  <Button size="sm" className="w-full">
                    Generate Irrigation Schedule
                  </Button>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </Card>
    </div>
  )
}
