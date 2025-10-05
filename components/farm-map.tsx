"use client"

import { Card } from "@/components/ui/card"
import { AlertTriangle, CheckCircle2, Droplets, Sprout, Sparkles } from "lucide-react"
import { CROPS, type CropType } from "@/types/crops"
import Image from "next/image"
import { useState } from "react"

interface FarmMapProps {
  cropHealth: number
  soilHealth: number
  water: number
  nutrients: number
  crops: Array<{
    type: CropType
    stageIndex: number
    stageProgress: number
    turnsInStage: number
    previousCrop?: CropType | null
  }>
  onPlotClick: (index: number) => void
  currentSeason?: string
}

export default function FarmMap({
  cropHealth,
  soilHealth,
  water,
  nutrients,
  crops,
  onPlotClick,
  currentSeason = "spring",
}: FarmMapProps) {
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set())

  const getCropImage = (cropType: CropType): string => {
    const imageMap: Record<CropType, string> = {
      wheat: "/Wheat.png",
      corn: "/Corn.png",
      soy: "/Soy.png",
      sunflower: "/Sunflower.png",
      vetch: "/Vetch.png",
      rye: "/Rye.png",
      clover: "/Clover.png",
      fallow: "/degraded-soil.jpg",
    }
    return imageMap[cropType] || "/degraded-soil.jpg"
  }

  const getCropColor = (cropType: CropType): string => {
    const colorMap: Record<CropType, string> = {
      wheat: "#f59e0b",
      corn: "#84cc16",
      soy: "#22c55e",
      sunflower: "#eab308",
      vetch: "#10b981",
      rye: "#059669",
      clover: "#14b8a6",
      fallow: "#78716c",
    }
    return colorMap[cropType] || "#78716c"
  }

  const getGrowthStage = (progress: number, soilHealth: number) => {
    if (soilHealth < 40) return "degraded"
    if (progress < 30) return "seedling"
    if (progress < 60) return "growing"
    if (progress < 90) return "mature"
    return "harvest-ready"
  }

  const getStageVisuals = (stage: string) => {
    const visuals = {
      degraded: {
        opacity: 0.4,
        scale: 0.8,
        filter: "grayscale(50%) brightness(0.7)",
        badge: "⚠️ Degraded",
        badgeColor: "bg-red-500",
      },
      seedling: {
        opacity: 0.5,
        scale: 0.7,
        filter: "brightness(1.1) saturate(0.8)",
        badge: "🌱 Seedling",
        badgeColor: "bg-green-400",
      },
      growing: {
        opacity: 0.75,
        scale: 0.85,
        filter: "brightness(1.05)",
        badge: "🌿 Growing",
        badgeColor: "bg-green-500",
      },
      mature: {
        opacity: 1,
        scale: 1,
        filter: "brightness(1) saturate(1.1)",
        badge: "✓ Mature",
        badgeColor: "bg-green-600",
      },
      "harvest-ready": {
        opacity: 1,
        scale: 1,
        filter: "brightness(1.1) saturate(1.2) drop-shadow(0 0 8px rgba(251, 191, 36, 0.5))",
        badge: "⭐ Ready to Harvest",
        badgeColor: "bg-yellow-500",
      },
    }
    return visuals[stage as keyof typeof visuals] || visuals.growing
  }

  const getHealthOverlay = (plotIndex: number, water: number, nutrients: number) => {
    const overlays = []

    // Water stress
    if (water < 40) {
      overlays.push({
        icon: <Droplets className="w-3 h-3" />,
        color: "text-orange-500",
        tint: "bg-orange-500/20",
        label: "Water Stress",
      })
    }

    // Nutrient deficiency
    if (nutrients < 40) {
      overlays.push({
        icon: <span className="text-xs font-bold">N↓</span>,
        color: "text-yellow-500",
        tint: "bg-yellow-500/20",
        label: "Low Nutrients",
      })
    }

    // Optimal health
    if (water >= 70 && nutrients >= 70 && soilHealth >= 70) {
      overlays.push({
        icon: <Sparkles className="w-3 h-3" />,
        color: "text-green-500",
        tint: "bg-green-500/10",
        label: "Optimal Health",
      })
    }

    return overlays
  }

  const getHealthStatus = (health: number) => {
    if (health >= 70) return { text: "Excellent", color: "text-green-600", icon: CheckCircle2 }
    if (health >= 50) return { text: "Good", color: "text-yellow-600", icon: CheckCircle2 }
    if (health >= 30) return { text: "Fair", color: "text-orange-600", icon: AlertTriangle }
    return { text: "Critical", color: "text-red-600", icon: AlertTriangle }
  }

  const status = getHealthStatus(cropHealth)
  const StatusIcon = status.icon

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Farm Overview</h2>
          <div className="flex items-center gap-2 text-sm">
            <StatusIcon className={`w-4 h-4 ${status.color}`} />
            <span className={`font-medium ${status.color}`}>{status.text}</span>
          </div>
        </div>

        <div className="relative bg-gradient-to-b from-sky-100 via-green-50 to-amber-50 rounded-lg overflow-hidden border-2 border-slate-300 p-6">
          <div className="grid grid-cols-3 gap-4">
            {crops.map((plot, i) => {
              const crop = CROPS[plot.type]
              const isFallow = plot.type === "fallow"
              const isDegraded = soilHealth < 40
              const growthStage = getGrowthStage(plot.stageProgress, soilHealth)
              const stageVisuals = getStageVisuals(growthStage)
              const healthOverlays = getHealthOverlay(i, water, nutrients)
              const cropImage = getCropImage(plot.type)
              const cropColor = getCropColor(plot.type)
              const imageLoadFailed = failedImages.has(i)

              return (
                <div
                  key={i}
                  onClick={() => onPlotClick(i)}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-105 hover:shadow-xl border-2 border-slate-300 bg-gradient-to-br from-amber-100 to-green-100"
                  style={{
                    borderColor: isDegraded ? "#ef4444" : "#cbd5e1",
                    borderWidth: isDegraded ? "3px" : "2px",
                  }}
                >
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                    style={{
                      opacity: stageVisuals.opacity,
                      transform: `scale(${stageVisuals.scale})`,
                      filter: stageVisuals.filter,
                      animation: growthStage === "harvest-ready" ? "pulse 2s ease-in-out infinite" : "none",
                    }}
                  >
                    {!imageLoadFailed ? (
                      <Image
                        src={cropImage || "/placeholder.svg"}
                        alt={crop.name}
                        width={120}
                        height={120}
                        className="object-contain pointer-events-none"
                        onError={() => {
                          setFailedImages((prev) => new Set(prev).add(i))
                        }}
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center rounded-lg"
                        style={{ backgroundColor: cropColor }}
                      >
                        <Sprout className="w-12 h-12 text-white/80" />
                      </div>
                    )}
                  </div>

                  {healthOverlays.map((overlay, idx) => (
                    <div
                      key={idx}
                      className={`absolute top-2 ${idx === 0 ? "right-2" : "right-8"} ${overlay.tint} rounded-full p-1.5 backdrop-blur-sm`}
                    >
                      <div className={overlay.color}>{overlay.icon}</div>
                    </div>
                  ))}

                  {!isFallow && (
                    <div
                      className={`absolute top-2 left-2 ${stageVisuals.badgeColor} text-white text-xs px-2 py-1 rounded-full font-semibold shadow-lg`}
                    >
                      {stageVisuals.badge}
                    </div>
                  )}

                  {!isFallow && !isDegraded && (
                    <div className="absolute bottom-2 left-2 right-2 bg-white/40 backdrop-blur-sm rounded-full h-2 overflow-hidden shadow-inner">
                      <div
                        className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
                        style={{ width: `${plot.stageProgress}%` }}
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/90 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                    <div className="text-white text-xs text-center space-y-1.5">
                      <div className="font-bold text-sm">{crop.name}</div>
                      {!isFallow && !isDegraded && (
                        <>
                          <div className="text-white/80">Stage: {crop.stages[plot.stageIndex]?.name || "Growing"}</div>
                          <div className="text-white/80">Progress: {Math.round(plot.stageProgress)}%</div>
                          <div className="text-white/80">Days: {plot.turnsInStage}</div>
                          <div className="flex gap-2 justify-center mt-2">
                            <div className="flex items-center gap-1">
                              <Droplets className="w-3 h-3" />
                              <span>{crop.waterNeed}%</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="font-bold">N</span>
                              <span>{crop.nitrogenNeed}%</span>
                            </div>
                          </div>
                        </>
                      )}
                      {isFallow && <div className="text-white/70">Click to plant crop</div>}
                      {isDegraded && (
                        <div className="text-red-400 font-semibold">Soil too degraded! Improve soil health first</div>
                      )}
                    </div>
                  </div>

                  {currentSeason === "winter" && (
                    <div className="absolute inset-0 bg-blue-100/20 pointer-events-none" />
                  )}
                  {currentSeason === "autumn" && !isFallow && growthStage === "mature" && (
                    <div className="absolute inset-0 bg-amber-100/30 pointer-events-none" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
          <div className="flex items-center gap-2 bg-green-50 rounded-lg p-2">
            <div className="w-3 h-3 rounded-full bg-green-600" />
            <span>Mature</span>
          </div>
          <div className="flex items-center gap-2 bg-yellow-50 rounded-lg p-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span>Harvest Ready</span>
          </div>
          <div className="flex items-center gap-2 bg-orange-50 rounded-lg p-2">
            <Droplets className="w-3 h-3 text-orange-500" />
            <span>Water Stress</span>
          </div>
          <div className="flex items-center gap-2 bg-yellow-50 rounded-lg p-2">
            <span className="font-bold text-yellow-600">N↓</span>
            <span>Low Nutrients</span>
          </div>
          <div className="flex items-center gap-2 bg-green-50 rounded-lg p-2">
            <Sparkles className="w-3 h-3 text-green-500" />
            <span>Optimal</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          <strong>Satellite View:</strong> Real-time NDVI data shows vegetation health. Click plots to manage crops.
        </p>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
      `}</style>
    </Card>
  )
}
