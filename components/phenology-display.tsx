"use client"

import { Card } from "@/components/ui/card"
import { CROPS, type CropType } from "@/types/crops"
import { Progress } from "@/components/ui/progress"
import { AlertCircle } from "lucide-react"

interface PhenologyDisplayProps {
  cropType: CropType
  currentStageIndex: number
  stageProgress: number // 0-100 within current stage
}

export default function PhenologyDisplay({ cropType, currentStageIndex, stageProgress }: PhenologyDisplayProps) {
  const crop = CROPS[cropType]

  if (crop.stages.length === 0) {
    return null
  }

  const currentStage = crop.stages[currentStageIndex]
  const overallProgress = ((currentStageIndex + stageProgress / 100) / crop.stages.length) * 100

  return (
    <Card className="p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-900">{crop.name} Growth</h3>
        <span className="text-sm text-slate-600">
          Stage {currentStageIndex + 1}/{crop.stages.length}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-slate-700">{currentStage.name}</span>
          <span className="text-slate-600">{Math.round(stageProgress)}%</span>
        </div>
        <Progress value={stageProgress} className="h-2" />
        <p className="text-xs text-slate-600">{currentStage.description}</p>
      </div>

      {(currentStage.criticalNeeds.nitrogen || currentStage.criticalNeeds.irrigation) && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg p-3">
          <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-amber-900">
            <span className="font-semibold">Critical Stage: </span>
            {currentStage.criticalNeeds.nitrogen && "Nitrogen application recommended. "}
            {currentStage.criticalNeeds.irrigation && "Ensure adequate irrigation. "}
          </div>
        </div>
      )}

      <div className="pt-2 border-t">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
          <span>Overall Progress</span>
          <span>{Math.round(overallProgress)}%</span>
        </div>
        <Progress value={overallProgress} className="h-1.5" />
      </div>
    </Card>
  )
}
