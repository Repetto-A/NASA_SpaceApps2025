"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import FarmMap from "@/components/farm-map"
import ResourcePanel from "@/components/resource-panel"
import ActionPanel from "@/components/action-panel"
import DataModal from "@/components/data-modal"
import IntroModal from "@/components/intro-modal"
import SeasonIndicator from "@/components/season-indicator"
import CropSelector from "@/components/crop-selector"
import EventModal from "@/components/event-modal"
import { BarChart3, AlertTriangle, Sparkles } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { RegionId } from "@/types/region"
import type { Season, CropType } from "@/types/crops"
import type { EnvironmentalEvent } from "@/types/events"
import { REGIONS } from "@/types/region"
import { CROPS, calculateRotationEffect, SEASONS } from "@/types/crops"
import { generateRandomEvent } from "@/types/events"

interface FarmDashboardProps {
  farmData: any
  setFarmData: (data: any) => void
  onEndCycle: () => void
  selectedRegion: RegionId | null
  currentSeason: Season
  setCurrentSeason: (season: Season) => void
}

const seasonCycle: Season[] = ["spring", "summer", "autumn", "winter"]

export default function FarmDashboard({
  farmData,
  setFarmData,
  onEndCycle,
  selectedRegion,
  currentSeason,
  setCurrentSeason,
}: FarmDashboardProps) {
  const [showDataModal, setShowDataModal] = useState(false)
  const [showIntroModal, setShowIntroModal] = useState(true)
  const [showCropSelector, setShowCropSelector] = useState(false)
  const [selectedPlotIndex, setSelectedPlotIndex] = useState<number | null>(null)
  const [alerts, setAlerts] = useState<string[]>([])
  const [activeEvent, setActiveEvent] = useState<EnvironmentalEvent | null>(null)
  const [previousData, setPreviousData] = useState(farmData)

  const regionName = selectedRegion ? REGIONS[selectedRegion].name : "Unknown Region"

  useEffect(() => {
    const phenologyAlerts: string[] = []

    farmData.crops.forEach((plot: any, index: number) => {
      if (plot.type !== "fallow") {
        const crop = CROPS[plot.type]
        const stage = crop.stages[plot.stageIndex]

        if (stage?.alert && plot.turnsInStage === 0) {
          phenologyAlerts.push(stage.alert)
        }
      }
    })

    if (phenologyAlerts.length > 0) {
      setAlerts((prev) => [...prev.filter((a) => !a.includes("stage")), ...phenologyAlerts])
    }
  }, [farmData.crops])

  useEffect(() => {
    const newAlerts: string[] = []

    if (farmData.soilHealth < 30) {
      newAlerts.push("Critical: Soil health is dangerously low! Add organic fertilizer immediately.")
    } else if (farmData.soilHealth < 50) {
      newAlerts.push("Warning: Soil health declining. Consider fertilizing soon.")
    }

    if (farmData.water < 20) {
      newAlerts.push("Critical: Water supply critically low! Irrigate your crops.")
    }

    if (farmData.sustainability < 40) {
      newAlerts.push("Warning: Sustainability at risk! Reduce chemical use and water waste.")
    }

    if (farmData.money < 100) {
      newAlerts.push("Critical: Low budget! You may go bankrupt soon.")
    }

    if (farmData.nutrients < 30) {
      newAlerts.push("Warning: Soil nutrients depleted. Crops will suffer without fertilization.")
    }

    setAlerts(newAlerts)
  }, [farmData])

  useEffect(() => {
    if (farmData.turn > 0 && farmData.turn !== previousData.turn) {
      const degradationRate = 2
      const nutrientDepletion = 3

      const updatedCrops = farmData.crops.map((plot: any) => {
        if (plot.type === "fallow") return plot

        const crop = CROPS[plot.type]
        const stage = crop.stages[plot.stageIndex]

        const newTurnsInStage = plot.turnsInStage + 1
        const newStageProgress = (newTurnsInStage / stage.duration) * 100

        if (newTurnsInStage >= stage.duration && plot.stageIndex < crop.stages.length - 1) {
          return {
            ...plot,
            stageIndex: plot.stageIndex + 1,
            turnsInStage: 0,
            stageProgress: 0,
          }
        }

        return {
          ...plot,
          turnsInStage: newTurnsInStage,
          stageProgress: Math.min(100, newStageProgress),
        }
      })

      let newSeason = currentSeason
      if (farmData.turn % 3 === 0) {
        const currentIndex = seasonCycle.indexOf(currentSeason)
        newSeason = seasonCycle[(currentIndex + 1) % 4]
        setCurrentSeason(newSeason)
      }

      setFarmData({
        ...farmData,
        soilHealth: Math.max(0, farmData.soilHealth - degradationRate),
        nutrients: Math.max(0, farmData.nutrients - nutrientDepletion),
        soilCapital: Math.max(0, farmData.soilCapital - 10),
        crops: updatedCrops,
      })

      if (selectedRegion && Math.random() < 0.35) {
        const event = generateRandomEvent(selectedRegion, newSeason)
        if (event) {
          setActiveEvent(event)
        }
      }
    }
    setPreviousData(farmData)
  }, [farmData])

  const handleMitigateEvent = () => {
    if (!activeEvent || !activeEvent.mitigationCost) return

    const mitigationMultiplier = 1 - (activeEvent.mitigationEffectiveness || 0)

    setFarmData((prev: any) => ({
      ...prev,
      money: prev.money - activeEvent.mitigationCost!,
      cropHealth: Math.max(
        0,
        Math.min(100, prev.cropHealth + (activeEvent.effects.cropHealthChange || 0) * mitigationMultiplier),
      ),
      water: Math.max(0, Math.min(100, prev.water + (activeEvent.effects.waterChange || 0) * mitigationMultiplier)),
      nutrients: Math.max(
        0,
        Math.min(100, prev.nutrients + (activeEvent.effects.nutrientChange || 0) * mitigationMultiplier),
      ),
      soilHealth: Math.max(
        0,
        Math.min(100, prev.soilHealth + (activeEvent.effects.soilHealthChange || 0) * mitigationMultiplier),
      ),
    }))

    setActiveEvent(null)
  }

  const handleAcceptEvent = () => {
    if (!activeEvent) return

    setFarmData((prev: any) => ({
      ...prev,
      cropHealth: Math.max(0, Math.min(100, prev.cropHealth + (activeEvent.effects.cropHealthChange || 0))),
      water: Math.max(0, Math.min(100, prev.water + (activeEvent.effects.waterChange || 0))),
      nutrients: Math.max(0, Math.min(100, prev.nutrients + (activeEvent.effects.nutrientChange || 0))),
      soilHealth: Math.max(0, Math.min(100, prev.soilHealth + (activeEvent.effects.soilHealthChange || 0))),
      money: prev.money + (activeEvent.effects.moneyChange || 0),
    }))

    setActiveEvent(null)
  }

  const handlePlotClick = (index: number) => {
    setSelectedPlotIndex(index)
    setShowCropSelector(true)
  }

  const handleSelectCrop = (cropType: CropType) => {
    if (selectedPlotIndex !== null) {
      const currentPlot = farmData.crops[selectedPlotIndex]
      const previousCropType = currentPlot.type

      const rotationEffect = calculateRotationEffect(previousCropType, cropType)

      const updatedHistory = currentPlot.history || []
      if (previousCropType !== "fallow") {
        updatedHistory.push({
          type: previousCropType,
          season: `${SEASONS[currentSeason].name} (Turn ${farmData.turn})`,
        })
      }

      const updatedCrops = [...farmData.crops]
      updatedCrops[selectedPlotIndex] = {
        ...currentPlot,
        type: cropType,
        stageIndex: 0,
        stageProgress: 0,
        turnsInStage: 0,
        history: updatedHistory,
        rotationMultiplier: rotationEffect.yieldMultiplier,
      }

      setFarmData({
        ...farmData,
        crops: updatedCrops,
        soilHealth: Math.max(0, Math.min(100, farmData.soilHealth + rotationEffect.soilHealthChange)),
        nutrients: Math.max(0, Math.min(100, farmData.nutrients + rotationEffect.nutrientChange)),
      })

      if (rotationEffect.type !== "neutral") {
        setAlerts((prev) => [rotationEffect.message, ...prev.slice(0, 2)])
        setTimeout(() => {
          setAlerts((prev) => prev.filter((a) => a !== rotationEffect.message))
        }, 8000)
      }
    }
  }

  const handleAction = (
    action: string,
    intensity: number,
    baseCost: number,
    waterChange: number,
    nutrientChange: number,
    healthChange: number,
    sustainabilityChange: number,
    soilHealthChange: number,
  ) => {
    const multiplier = intensity / 100
    const actualCost = Math.round(baseCost * multiplier)

    if (actualCost > farmData.money) {
      return
    }

    let efficiencyMultiplier = 1
    if (intensity > 80) {
      efficiencyMultiplier = 0.7
    } else if (intensity > 60) {
      efficiencyMultiplier = 0.85
    }

    const actualWaterChange = waterChange * multiplier * efficiencyMultiplier
    const actualNutrientChange = nutrientChange * multiplier * efficiencyMultiplier
    const actualHealthChange = healthChange * multiplier * efficiencyMultiplier
    const actualSustainabilityChange = sustainabilityChange * multiplier
    const actualSoilHealthChange = soilHealthChange * multiplier * efficiencyMultiplier

    const environmentalImpactChange =
      sustainabilityChange < 0 ? Math.abs(sustainabilityChange) * multiplier : -5 * multiplier

    const revenueChange = actualHealthChange * 10 - actualCost * 0.5

    setFarmData({
      ...farmData,
      money: farmData.money - actualCost,
      water: Math.max(0, Math.min(100, farmData.water + actualWaterChange)),
      nutrients: Math.max(0, Math.min(100, farmData.nutrients + actualNutrientChange)),
      soilHealth: Math.max(0, Math.min(100, farmData.soilHealth + actualSoilHealthChange)),
      cropHealth: Math.max(0, Math.min(100, farmData.cropHealth + actualHealthChange)),
      sustainability: Math.max(0, Math.min(100, farmData.sustainability + actualSustainabilityChange)),
      environmentalImpact: Math.max(0, Math.min(100, farmData.environmentalImpact + environmentalImpactChange)),
      soilCapital: Math.max(0, farmData.soilCapital + actualSoilHealthChange * 2),
      revenue: farmData.revenue + revenueChange,
      turn: farmData.turn + 1,
    })
  }

  const waterNeeded =
    farmData.crops.reduce((total: number, plot: any) => {
      if (plot.type === "fallow") return total
      const crop = CROPS[plot.type]
      return total + (crop.waterRequirement || 50)
    }, 0) / farmData.crops.length

  const region = selectedRegion ? REGIONS[selectedRegion] : null
  const temperature = 75 + (currentSeason === "summer" ? 15 : currentSeason === "winter" ? -15 : 0)
  const humidity = region?.rainfall === "High" ? 70 : region?.rainfall === "Medium" ? 50 : 30

  const currentCropStage = farmData.crops.find((p: any) => p.type !== "fallow")
  const currentStage = currentCropStage
    ? CROPS[currentCropStage.type].stages[currentCropStage.stageIndex]?.name || "Germination"
    : "Germination"

  const isGameOver = farmData.money <= 0 || farmData.cropHealth <= 0 || farmData.soilHealth <= 0
  const canHarvest = farmData.turn >= 10 && !isGameOver

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-green-50 to-blue-50">
      {showIntroModal && <IntroModal regionName={regionName} onClose={() => setShowIntroModal(false)} />}
      {showCropSelector && selectedPlotIndex !== null && (
        <CropSelector
          currentSeason={currentSeason}
          previousCrop={farmData.crops[selectedPlotIndex]?.type || null}
          onSelectCrop={handleSelectCrop}
          onClose={() => setShowCropSelector(false)}
        />
      )}
      {activeEvent && (
        <EventModal
          event={activeEvent}
          farmMoney={farmData.money}
          onMitigate={handleMitigateEvent}
          onAccept={handleAcceptEvent}
        />
      )}

      <header className="border-b-4 border-amber-200 bg-gradient-to-r from-green-600 to-green-700 shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
              <Sparkles className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md">My Farm</h1>
              <p className="text-sm text-green-100">
                Day {farmData.turn} • {regionName}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setShowDataModal(true)}
              className="gap-2 bg-white hover:bg-green-50 text-green-700 font-semibold shadow-md"
            >
              <BarChart3 className="w-5 h-5" />
              View Data
            </Button>
            <Button
              onClick={onEndCycle}
              disabled={!canHarvest}
              size="lg"
              className={`gap-2 font-bold shadow-lg ${
                canHarvest ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-gray-300 text-gray-600"
              }`}
            >
              {isGameOver ? "Game Over" : canHarvest ? "🌾 Harvest!" : `${10 - farmData.turn} days left`}
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-4 border-4 border-amber-200">
          <SeasonIndicator currentSeason={currentSeason} turn={farmData.turn} />
        </div>

        {activeEvent && (
          <Alert className="bg-red-50 border-4 border-red-300 shadow-lg">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <AlertDescription className="font-bold text-lg text-red-900">
              {activeEvent.name}: {activeEvent.description}
            </AlertDescription>
          </Alert>
        )}

        {alerts.length > 0 && (
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <Alert
                key={i}
                className="bg-orange-50 border-4 border-orange-300 shadow-md animate-in fade-in slide-in-from-top-2"
              >
                <AlertTriangle className="h-6 w-6 text-orange-600" />
                <AlertDescription className="font-semibold text-base text-orange-900">{alert}</AlertDescription>
              </Alert>
            ))}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-green-200">
              <h2 className="text-2xl font-bold text-green-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Your Farm
              </h2>
              <FarmMap
                cropHealth={farmData.cropHealth}
                soilHealth={farmData.soilHealth}
                water={farmData.water}
                crops={farmData.crops}
                onPlotClick={handlePlotClick}
              />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-blue-200">
              <h2 className="text-2xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Farm Actions
              </h2>
              <ActionPanel farmData={farmData} onAction={handleAction} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-amber-200">
              <h2 className="text-2xl font-bold text-amber-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Farm Status
              </h2>
              <ResourcePanel farmData={farmData} previousData={previousData} />
            </div>
          </div>
        </div>
      </div>

      {showDataModal && (
        <DataModal onClose={() => setShowDataModal(false)} regionName={regionName} currentSeason={currentSeason} />
      )}
    </div>
  )
}
