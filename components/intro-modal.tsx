"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertTriangle, Sprout, Droplets, TrendingDown } from "lucide-react"

interface IntroModalProps {
  regionName: string
  onClose: () => void
}

export default function IntroModal({ regionName, onClose }: IntroModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm overflow-y-auto">
      <Card className="max-w-2xl w-full my-8 animate-in fade-in zoom-in-95 duration-300">
        <div className="max-h-[calc(100vh-12rem)] overflow-y-auto p-6 md:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-slate-900">A Farm in Crisis</h2>
            <p className="text-lg text-slate-600">
              You've inherited a degraded farm in <span className="font-semibold text-sky-700">{regionName}</span>
            </p>
          </div>

          <div className="space-y-4 bg-slate-50 rounded-lg p-6">
            <p className="text-slate-700 leading-relaxed">
              Years of poor management have taken their toll. The soil is depleted, water resources are stressed, and
              sustainability is at an all-time low. But there's hope.
            </p>

            <div className="grid gap-3">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">Soil Health: Critical</p>
                  <p className="text-sm text-slate-600">
                    Years of over-farming have depleted soil nutrients and structure
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Droplets className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">Water Stress: High</p>
                  <p className="text-sm text-slate-600">Inefficient irrigation has led to water scarcity</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sprout className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900">Crop Health: Poor</p>
                  <p className="text-sm text-slate-600">Current crops are struggling to survive</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-sky-50 border-2 border-sky-200 rounded-lg p-6 space-y-2">
            <h3 className="font-semibold text-sky-900 text-lg">Your Mission</h3>
            <p className="text-sky-800">
              Can you restore this farm to profitability while maintaining sustainability? Use NASA satellite data and
              smart agricultural practices to save the harvest and rebuild soil health.
            </p>
          </div>
        </div>

        <div className="border-t bg-slate-50 p-4 md:p-6 rounded-b-xl">
          <Button
            onClick={onClose}
            size="lg"
            className="w-full bg-sky-600 hover:bg-sky-700 text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Accept the Challenge
          </Button>
        </div>
      </Card>
    </div>
  )
}
