"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { REGIONS, type RegionId } from "@/types/region"
import { Droplets, Thermometer, Sprout, AlertTriangle } from "lucide-react"

interface RegionSelectionProps {
  onSelectRegion: (regionId: RegionId) => void
}

export default function RegionSelection({ onSelectRegion }: RegionSelectionProps) {
  const [hoveredRegion, setHoveredRegion] = useState<RegionId | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<RegionId | null>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  const handleMapClick = (event: React.MouseEvent<HTMLImageElement>) => {
    if (!imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    // Define approximate regions based on % coordinates from the colored map
    // NOA (yellow): top-left (x: 10-50%, y: 0-30%)
    // NEA (green): top-right (x: 50-95%, y: 0-30%)
    // Cuyo (orange): middle-left (x: 0-40%, y: 30-55%)
    // Pampa (purple): center (x: 40-85%, y: 30-50%)
    // Patagonia (teal): bottom (x: 0-100%, y: 50-100%)

    let region: RegionId | null = null

    if (y < 28) {
      // Top section
      region = x < 50 ? "noa" : "nea"
    } else if (y < 50) {
      // Middle section
      if (x < 45) {
        region = "cuyo"
      } else {
        region = "pampa"
      }
    } else {
      // Bottom section
      region = "patagonia"
    }

    if (region) {
      setSelectedRegion(region)
    }
  }

  const handleMapMouseMove = (event: React.MouseEvent<HTMLImageElement>) => {
    if (!imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100

    let region: RegionId | null = null

    if (y < 28) {
      region = x < 50 ? "noa" : "nea"
    } else if (y < 50) {
      if (x < 45) {
        region = "cuyo"
      } else {
        region = "pampa"
      }
    } else {
      region = "patagonia"
    }

    setHoveredRegion(region)
  }

  const handleMapMouseLeave = () => {
    setHoveredRegion(null)
  }

  const handleConfirm = () => {
    if (selectedRegion) {
      onSelectRegion(selectedRegion)
    }
  }

  const displayedRegion = selectedRegion || hoveredRegion
  const regionData = displayedRegion ? REGIONS[displayedRegion] : null

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-50 p-3 md:p-4">
      <div className="mx-auto max-w-7xl h-full flex flex-col min-h-0">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="mb-2 font-serif text-2xl font-bold text-slate-900 md:text-3xl">Choose Your Region</h1>
          <p className="text-base text-slate-600">
            Select an agricultural region in Argentina to begin your farming journey
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2 flex-1 min-h-0">
          {/* Map Section */}
          <Card className="p-4 shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">Argentina Agricultural Regions</h2>
            <div className="relative">
              <img
                ref={imageRef}
                src="/arg_map.png"
                alt="Argentina Agricultural Regions Map"
                onClick={handleMapClick}
                onMouseMove={handleMapMouseMove}
                onMouseLeave={handleMapMouseLeave}
                className="w-full h-auto max-h-[64vh] md:max-h-[66vh] lg:max-h-[70vh] object-contain cursor-pointer hover:brightness-105 transition-all duration-200 rounded-lg shadow-md"
              />
              {/* Hover feedback */}
              {hoveredRegion && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border-2 border-sky-200">
                  <p className="text-sm font-semibold text-slate-900">
                    {hoveredRegion === selectedRegion ? "Selected: " : "Hover: "}
                    {REGIONS[hoveredRegion].name}
                  </p>
                </div>
              )}
              {/* Inline instruction to save layout space */}
              <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur px-2 py-1 rounded-full border text-[11px] text-slate-700 shadow-sm">
                Click on a region
              </div>
            </div>
            
          </Card>

          {/* Region Info Section */}
          <div className="space-y-3 min-h-0 overflow-auto">
            {regionData ? (
              <>
                <Card className="border-2 border-sky-200 bg-gradient-to-br from-white to-sky-50 p-4">
                  <div className="mb-4">
                    <h2 className="mb-1 font-serif text-xl font-bold text-slate-900">{regionData.name}</h2>
                    <p className="text-sm text-slate-600">{regionData.description}</p>
                  </div>

                  {/* Characteristics */}
                  <div className="mb-6 space-y-3">
                    <div className="flex items-center gap-3">
                      <Sprout className="h-5 w-5 text-green-600" />
                      <div className="flex-1">
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-700">Soil Fertility</span>
                          <span className="text-slate-600">{regionData.characteristics.soilFertility}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-green-500 transition-all duration-500"
                            style={{ width: `${regionData.characteristics.soilFertility}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Droplets className="h-5 w-5 text-blue-600" />
                      <div className="flex-1">
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-700">Rainfall</span>
                          <span className="text-slate-600">{regionData.characteristics.rainfall}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-blue-500 transition-all duration-500"
                            style={{ width: `${regionData.characteristics.rainfall}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Thermometer className="h-5 w-5 text-orange-600" />
                      <div className="flex-1">
                        <div className="mb-1 flex items-center justify-between text-sm">
                          <span className="font-medium text-slate-700">Irrigation Need</span>
                          <span className="text-slate-600">{regionData.characteristics.irrigationNeed}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full bg-orange-500 transition-all duration-500"
                            style={{ width: `${regionData.characteristics.irrigationNeed}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Crops */}
                  <div className="mb-4">
                    <h3 className="mb-2 text-sm font-semibold text-slate-700">Best Crops</h3>
                    <div className="flex flex-wrap gap-2">
                      {regionData.crops.map((crop) => (
                        <span
                          key={crop}
                          className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800"
                        >
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Risks */}
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      Regional Risks
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {regionData.risks.map((risk) => (
                        <span
                          key={risk}
                          className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800"
                        >
                          {risk}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>

                {selectedRegion && (
                  <Button
                    onClick={handleConfirm}
                    className="w-full bg-sky-600 text-base font-semibold hover:bg-sky-700"
                  >
                    Start Farming in {regionData.name}
                  </Button>
                )}
              </>
            ) : (
              <Card className="flex h-full items-center justify-center p-8">
                <div className="text-center">
                  <Sprout className="mx-auto mb-4 h-16 w-16 text-slate-300" />
                  <p className="text-lg text-slate-500">Hover over or click a region to see details</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
