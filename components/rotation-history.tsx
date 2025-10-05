"use client"

import { Card } from "@/components/ui/card"
import { CROPS, type CropType } from "@/types/crops"
import { Sprout, TrendingUp, AlertCircle } from "lucide-react"

interface RotationHistoryProps {
  cropHistory: Array<{ type: CropType; season: string }>
}

export default function RotationHistory({ cropHistory }: RotationHistoryProps) {
  if (cropHistory.length === 0) {
    return null
  }

  const recentHistory = cropHistory.slice(-4).reverse()

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">Crop Rotation History</h3>
        <TrendingUp className="w-4 h-4 text-green-600" />
      </div>

      <div className="space-y-2">
        {recentHistory.map((entry, index) => {
          const crop = CROPS[entry.type]
          const isRecent = index === 0

          return (
            <div
              key={index}
              className={`flex items-center gap-3 p-2 rounded-lg ${isRecent ? "bg-sky-50 border border-sky-200" : "bg-slate-50"}`}
            >
              <div
                className="w-8 h-8 rounded flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: crop.color + "40" }}
              >
                <Sprout className="w-4 h-4" style={{ color: crop.color }} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900">{crop.name}</p>
                <p className="text-xs text-slate-600">{entry.season}</p>
              </div>
              {isRecent && <span className="text-xs font-medium text-sky-700">Current</span>}
            </div>
          )
        })}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-xs text-blue-900 flex items-start gap-2">
          <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
          <span>
            Rotate crops to maintain soil health! Avoid planting the same crop repeatedly. Use cover crops between cash
            crops.
          </span>
        </p>
      </div>
    </Card>
  )
}
