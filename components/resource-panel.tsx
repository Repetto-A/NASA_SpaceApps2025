import { Droplets, Leaf, Heart, Sprout } from "lucide-react"

interface ResourcePanelProps {
  farmData: {
    water: number
    nutrients: number
    soilHealth: number
    money: number
    cropHealth: number
    sustainability: number
  }
  previousData: {
    water: number
    nutrients: number
    soilHealth: number
    money: number
    cropHealth: number
    sustainability: number
  }
}

export default function ResourcePanel({ farmData, previousData }: ResourcePanelProps) {
  const getStatusColor = (value: number) => {
    if (value >= 70) return "text-green-600"
    if (value >= 40) return "text-yellow-600"
    return "text-red-600"
  }

  const getProgressColor = (value: number) => {
    if (value >= 70) return "bg-green-500"
    if (value >= 40) return "bg-yellow-500"
    return "bg-red-500"
  }

  const resources = [
    {
      label: "Water",
      value: farmData.water,
      icon: Droplets,
      color: "text-blue-600",
      emoji: "💧",
    },
    {
      label: "Nutrients",
      value: farmData.nutrients,
      icon: Leaf,
      color: "text-green-600",
      emoji: "🌱",
    },
    {
      label: "Soil Health",
      value: farmData.soilHealth,
      icon: Sprout,
      color: "text-amber-600",
      emoji: "🌾",
    },
    {
      label: "Crop Health",
      value: farmData.cropHealth,
      icon: Heart,
      color: "text-red-600",
      emoji: "❤️",
    },
    {
      label: "Eco Score",
      value: farmData.sustainability,
      icon: Sprout,
      color: "text-teal-600",
      emoji: "🌍",
    },
  ]

  return (
    <div className="space-y-6">
      <div
        className={`rounded-2xl p-6 flex items-center justify-between shadow-lg border-4 ${
          farmData.money < 100
            ? "bg-red-50 border-red-300"
            : "bg-gradient-to-br from-green-50 to-emerald-50 border-green-300"
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="text-5xl">💰</div>
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Your Money</p>
            <p className={`text-4xl font-bold ${getStatusColor(farmData.money / 10)}`}>${farmData.money}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {resources.map((resource, i) => {
          const Icon = resource.icon
          return (
            <div key={i} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{resource.emoji}</span>
                  <span className="font-bold text-base">{resource.label}</span>
                </div>
                <span className={`text-2xl font-bold ${getStatusColor(resource.value)}`}>
                  {Math.round(resource.value)}%
                </span>
              </div>
              <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                <div
                  className={`absolute top-0 left-0 h-full ${getProgressColor(resource.value)} transition-all rounded-full`}
                  style={{ width: `${resource.value}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-4 text-center border-2 border-blue-200">
        <p className="text-sm font-semibold text-foreground">
          {farmData.cropHealth >= 70 && farmData.soilHealth >= 70
            ? "🌟 Your farm is doing great!"
            : farmData.cropHealth >= 40 && farmData.soilHealth >= 40
              ? "⚠️ Your farm needs attention"
              : "🚨 Your farm needs help now!"}
        </p>
      </div>
    </div>
  )
}
