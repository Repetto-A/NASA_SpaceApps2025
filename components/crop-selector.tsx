"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CROPS, type CropType, type Season, SEASONS, calculateRotationEffect } from "@/types/crops"
import { Sprout, Droplets, Zap, AlertCircle, CheckCircle, XCircle } from "lucide-react"
import Image from "next/image"

interface CropSelectorProps {
  currentSeason: Season
  previousCrop: CropType | null
  onSelectCrop: (cropType: CropType) => void
  onClose: () => void
}

export default function CropSelector({ currentSeason, previousCrop, onSelectCrop, onClose }: CropSelectorProps) {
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

  const availableCrops = Object.values(CROPS).filter(
    (crop) => crop.sowingSeason.includes(currentSeason) || crop.id === "fallow",
  )

  const mainCrops = availableCrops.filter((crop) => !crop.isCoverCrop && crop.id !== "fallow")
  const coverCrops = availableCrops.filter((crop) => crop.isCoverCrop)
  const fallowOption = availableCrops.find((crop) => crop.id === "fallow")

  const getRotationBadge = (cropType: CropType) => {
    const effect = calculateRotationEffect(previousCrop, cropType)
    if (effect.type === "bonus") {
      return (
        <Badge className="bg-green-100 text-green-800 border-green-300">
          <CheckCircle className="w-3 h-3 mr-1" />
          Good Rotation
        </Badge>
      )
    } else if (effect.type === "penalty") {
      return (
        <Badge className="bg-red-100 text-red-800 border-red-300">
          <XCircle className="w-3 h-3 mr-1" />
          Poor Rotation
        </Badge>
      )
    }
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4">
        <div className="space-y-2">
          <h2 className="font-serif text-2xl font-bold text-slate-900">Select Crop to Plant</h2>
          <p className="text-slate-600">
            Choose a crop suitable for {SEASONS[currentSeason].name}
            {previousCrop && previousCrop !== "fallow" && (
              <span className="font-medium"> • Previous: {CROPS[previousCrop].name}</span>
            )}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-lg text-slate-900">Main Crops</h3>
          <div className="grid gap-3">
            {mainCrops.map((crop) => {
              const rotationEffect = calculateRotationEffect(previousCrop, crop.id)
              return (
                <Card
                  key={crop.id}
                  className={`p-4 hover:border-sky-300 hover:shadow-lg transition-all cursor-pointer ${
                    rotationEffect.type === "bonus"
                      ? "border-green-300 bg-green-50/30"
                      : rotationEffect.type === "penalty"
                        ? "border-red-300 bg-red-50/30"
                        : ""
                  }`}
                  onClick={() => {
                    onSelectCrop(crop.id)
                    onClose()
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-amber-50 to-green-50 border-2 border-slate-200 overflow-hidden">
                      <Image
                        src={getCropImage(crop.id) || "/placeholder.svg"}
                        alt={crop.name}
                        width={56}
                        height={56}
                        className="object-contain"
                        onError={(e) => {
                          // Fallback to icon if image fails
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                        }}
                      />
                      {/* Fallback icon */}
                      <Sprout className="w-8 h-8" style={{ color: crop.color, display: "none" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg text-slate-900">{crop.name}</h3>
                        {getRotationBadge(crop.id)}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        Sowing: {crop.sowingSeason.map((s) => SEASONS[s].name).join(", ")} • Harvest:{" "}
                        {crop.harvestSeason.map((s) => SEASONS[s].name).join(", ")}
                      </p>
                      {rotationEffect.type !== "neutral" && (
                        <p className="text-xs text-slate-700 mb-2 italic">{rotationEffect.message}</p>
                      )}
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Droplets className="w-4 h-4 text-blue-600" />
                          <span className="text-slate-700">Water: {crop.waterNeed}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-4 h-4 text-green-600" />
                          <span className="text-slate-700">Nitrogen: {crop.nitrogenNeed}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>

        {coverCrops.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg text-slate-900">Cover Crops</h3>
              <Badge className="bg-emerald-100 text-emerald-800 border-emerald-300">Soil Health</Badge>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-3">
              <p className="text-sm text-emerald-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Cover crops don't produce yield but significantly improve soil health, fix nitrogen, and prevent
                  erosion. Plant them between cash crops for long-term sustainability!
                </span>
              </p>
            </div>
            <div className="grid gap-3">
              {coverCrops.map((crop) => (
                <Card
                  key={crop.id}
                  className="p-4 hover:border-emerald-300 hover:shadow-lg transition-all cursor-pointer border-emerald-200 bg-emerald-50/30"
                  onClick={() => {
                    onSelectCrop(crop.id)
                    onClose()
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-emerald-200 overflow-hidden">
                      <Image
                        src={getCropImage(crop.id) || "/placeholder.svg"}
                        alt={crop.name}
                        width={56}
                        height={56}
                        className="object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                        }}
                      />
                      <Sprout className="w-8 h-8" style={{ color: crop.color, display: "none" }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg text-slate-900">{crop.name}</h3>
                        {crop.nitrogenFixing && (
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <Zap className="w-3 h-3 mr-1" />
                            N-Fixing
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 mb-2">
                        Sowing: {crop.sowingSeason.map((s) => SEASONS[s].name).join(", ")} • Duration:{" "}
                        {crop.growthDuration} turns
                      </p>
                      <p className="text-xs text-emerald-700 font-medium">
                        Benefits: +10 Soil Health
                        {crop.nitrogenFixing && " • +15 Nitrogen"}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {fallowOption && (
          <Card
            className="p-4 hover:border-slate-300 hover:shadow-lg transition-all cursor-pointer bg-slate-50"
            onClick={() => {
              onSelectCrop(fallowOption.id)
              onClose()
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-slate-200 flex items-center justify-center overflow-hidden border-2 border-slate-300">
                <Image
                  src={getCropImage(fallowOption.id) || "/placeholder.svg"}
                  alt={fallowOption.name}
                  width={40}
                  height={40}
                  className="object-contain opacity-60"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = "none"
                  }}
                />
                <Sprout className="w-5 h-5 text-slate-500" style={{ display: "none" }} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{fallowOption.name}</h3>
                <p className="text-sm text-slate-600">Leave plot empty (no benefits or costs)</p>
              </div>
            </div>
          </Card>
        )}

        <Button variant="outline" onClick={onClose} className="w-full bg-transparent">
          Cancel
        </Button>
      </Card>
    </div>
  )
}
