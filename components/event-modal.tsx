"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { EnvironmentalEvent } from "@/types/events"
import { AlertTriangle, CloudRain, Thermometer, Wind, Bug, CloudSnow, CloudHail } from "lucide-react"

interface EventModalProps {
  event: EnvironmentalEvent
  farmMoney: number
  onMitigate: () => void
  onAccept: () => void
}

const eventIcons = {
  frost: CloudSnow,
  drought: Thermometer,
  flood: CloudRain,
  heatwave: Thermometer,
  pest: Bug,
  disease: AlertTriangle,
  wind: Wind,
  hail: CloudHail,
}

const severityColors = {
  low: "bg-yellow-100 text-yellow-800 border-yellow-300",
  medium: "bg-orange-100 text-orange-800 border-orange-300",
  high: "bg-red-100 text-red-800 border-red-300",
  critical: "bg-red-200 text-red-900 border-red-400",
}

export default function EventModal({ event, farmMoney, onMitigate, onAccept }: EventModalProps) {
  const Icon = eventIcons[event.type]
  const canAffordMitigation = event.canMitigate && event.mitigationCost ? farmMoney >= event.mitigationCost : false

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <Card className="max-w-lg w-full p-6 space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="font-serif text-2xl font-bold text-slate-900">{event.name}</h2>
              <Badge className={severityColors[event.severity]}>{event.severity.toUpperCase()}</Badge>
            </div>
            <p className="text-slate-600">{event.description}</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-lg p-4 space-y-2">
          <h3 className="font-semibold text-slate-900 mb-2">Expected Impact:</h3>
          <div className="space-y-1 text-sm">
            {event.effects.cropHealthChange && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Crop Health:</span>
                <span className="font-medium text-red-600">{event.effects.cropHealthChange}%</span>
              </div>
            )}
            {event.effects.waterChange && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Water Level:</span>
                <span className={`font-medium ${event.effects.waterChange > 0 ? "text-blue-600" : "text-red-600"}`}>
                  {event.effects.waterChange > 0 ? "+" : ""}
                  {event.effects.waterChange}%
                </span>
              </div>
            )}
            {event.effects.nutrientChange && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Soil Nutrients:</span>
                <span className="font-medium text-red-600">{event.effects.nutrientChange}%</span>
              </div>
            )}
            {event.effects.soilHealthChange && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Soil Health:</span>
                <span className="font-medium text-red-600">{event.effects.soilHealthChange}%</span>
              </div>
            )}
            {event.effects.yieldMultiplier && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Yield Impact:</span>
                <span className="font-medium text-red-600">
                  {Math.round((1 - event.effects.yieldMultiplier) * 100)}% reduction
                </span>
              </div>
            )}
            {event.effects.moneyChange && (
              <div className="flex items-center justify-between">
                <span className="text-slate-700">Direct Costs:</span>
                <span className="font-medium text-red-600">${Math.abs(event.effects.moneyChange)}</span>
              </div>
            )}
          </div>
          <div className="pt-2 border-t border-slate-200">
            <p className="text-xs text-slate-600">
              Duration: {event.duration} turn{event.duration > 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {event.canMitigate && event.mitigationCost && event.mitigationEffectiveness && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Mitigation Available</h3>
            <p className="text-sm text-blue-800 mb-3">
              You can take protective measures to reduce the impact by {Math.round(event.mitigationEffectiveness * 100)}
              %
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-900 font-medium">Mitigation Cost:</span>
              <span className="text-blue-900 font-bold">${event.mitigationCost}</span>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          {event.canMitigate && event.mitigationCost && (
            <Button
              onClick={onMitigate}
              disabled={!canAffordMitigation}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Mitigate (${event.mitigationCost})
            </Button>
          )}
          <Button onClick={onAccept} variant="outline" className={event.canMitigate ? "flex-1" : "w-full"}>
            {event.canMitigate ? "Accept Risk" : "Continue"}
          </Button>
        </div>

        {event.canMitigate && !canAffordMitigation && (
          <p className="text-xs text-red-600 text-center">Insufficient funds for mitigation</p>
        )}
      </Card>
    </div>
  )
}
