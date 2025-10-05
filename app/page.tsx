"use client"

import { useState } from "react"
import WelcomeScreen from "@/components/welcome-screen"
import RegionSelection from "@/components/region-selection"
import FarmDashboard from "@/components/farm-dashboard"
import ResultsScreen from "@/components/results-screen"
import SeasonReport from "@/components/season-report"
import type { RegionId } from "@/types/region"
import type { Season, CropType } from "@/types/crops"
import { REGIONS } from "@/types/region"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<"welcome" | "region" | "dashboard" | "results">("welcome")
  const [selectedRegion, setSelectedRegion] = useState<RegionId | null>(null)
  const [currentSeason, setCurrentSeason] = useState<Season>("spring")
  const [initialFarmData, setInitialFarmData] = useState({
    water: 100,
    nutrients: 100,
    soilHealth: 100,
    money: 1000,
    cropHealth: 75,
    sustainability: 80,
    soilCapital: 500,
    environmentalImpact: 50,
    revenue: 0,
    turn: 0,
    crops: Array(9).fill({ type: "fallow" as CropType, stageIndex: 0, stageProgress: 0, turnsInStage: 0 }),
  })
  const [farmData, setFarmData] = useState({
    water: 100,
    nutrients: 100,
    soilHealth: 100,
    money: 1000,
    cropHealth: 75,
    sustainability: 80,
    soilCapital: 500,
    environmentalImpact: 50,
    revenue: 0,
    turn: 0,
    crops: Array(9).fill({ type: "fallow" as CropType, stageIndex: 0, stageProgress: 0, turnsInStage: 0 }),
  })
  const [showSeasonReport, setShowSeasonReport] = useState(false)

  const handleStartGame = () => {
    setCurrentScreen("region")
  }

  const handleSelectRegion = (regionId: RegionId) => {
    setSelectedRegion(regionId)

    const region = REGIONS[regionId]
    const baseWater = 45
    const baseNutrients = 35
    const baseSoilHealth = 35
    const baseSustainability = 35
    const baseCropHealth = 40
    const baseSoilCapital = 250
    const baseEnvironmentalImpact = 70

    const waterModifier = region.characteristics.rainfall / 100
    const soilModifier = region.characteristics.soilFertility / 100

    const newFarmData = {
      water: Math.round(baseWater * waterModifier),
      nutrients: Math.round(baseNutrients * soilModifier),
      soilHealth: Math.round(baseSoilHealth * soilModifier),
      money: 800,
      cropHealth: baseCropHealth,
      sustainability: baseSustainability,
      soilCapital: Math.round(baseSoilCapital * soilModifier),
      environmentalImpact: baseEnvironmentalImpact,
      revenue: 0,
      turn: 0,
      crops: Array(9).fill({ type: "fallow" as CropType, stageIndex: 0, stageProgress: 0, turnsInStage: 0 }),
    }

    setFarmData(newFarmData)
    setInitialFarmData(newFarmData)

    setCurrentScreen("dashboard")
  }

  const handleEndCycle = () => {
    setShowSeasonReport(true)
  }

  const handleContinueFromReport = () => {
    setShowSeasonReport(false)
    setCurrentScreen("results")
  }

  const handleReviewFarm = () => {
    setShowSeasonReport(false)
  }

  const handlePlayAgain = () => {
    if (selectedRegion) {
      const region = REGIONS[selectedRegion]
      const baseWater = 45
      const baseNutrients = 35
      const baseSoilHealth = 35
      const baseSustainability = 35
      const baseCropHealth = 40
      const baseSoilCapital = 250
      const baseEnvironmentalImpact = 70

      const waterModifier = region.characteristics.rainfall / 100
      const soilModifier = region.characteristics.soilFertility / 100

      const newFarmData = {
        water: Math.round(baseWater * waterModifier),
        nutrients: Math.round(baseNutrients * soilModifier),
        soilHealth: Math.round(baseSoilHealth * soilModifier),
        money: 800,
        cropHealth: baseCropHealth,
        sustainability: baseSustainability,
        soilCapital: Math.round(baseSoilCapital * soilModifier),
        environmentalImpact: baseEnvironmentalImpact,
        revenue: 0,
        turn: 0,
        crops: Array(9).fill({ type: "fallow" as CropType, stageIndex: 0, stageProgress: 0, turnsInStage: 0 }),
      }

      setFarmData(newFarmData)
      setInitialFarmData(newFarmData)
      setCurrentSeason("spring")
    }
    setCurrentScreen("dashboard")
  }

  const handleBackToHome = () => {
    setCurrentScreen("welcome")
  }

  return (
    <main className="min-h-screen">
      {currentScreen === "welcome" && <WelcomeScreen onStart={handleStartGame} />}
      {currentScreen === "region" && <RegionSelection onSelectRegion={handleSelectRegion} />}
      {currentScreen === "dashboard" && (
        <>
          <FarmDashboard
            farmData={farmData}
            setFarmData={setFarmData}
            onEndCycle={handleEndCycle}
            selectedRegion={selectedRegion}
            currentSeason={currentSeason}
            setCurrentSeason={setCurrentSeason}
          />
          {showSeasonReport && (
            <SeasonReport
              farmData={farmData}
              initialData={initialFarmData}
              onClose={handleReviewFarm}
              onContinue={handleContinueFromReport}
            />
          )}
        </>
      )}
      {currentScreen === "results" && (
        <ResultsScreen farmData={farmData} onPlayAgain={handlePlayAgain} onBackToHome={handleBackToHome} />
      )}
    </main>
  )
}
