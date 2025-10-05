export type Season = "spring" | "summer" | "autumn" | "winter"
export type CropType = "wheat" | "soy" | "corn" | "sunflower" | "fallow" | "vetch" | "rye" | "clover"

export interface PhenologicalStage {
  name: string
  description: string
  duration: number // turns
  criticalNeeds: {
    nitrogen?: boolean
    irrigation?: boolean
    pestControl?: boolean
  }
  alert?: string
}

export interface CropData {
  id: CropType
  name: string
  sowingSeason: Season[]
  harvestSeason: Season[]
  growthDuration: number // total turns
  stages: PhenologicalStage[]
  waterNeed: number // 0-100
  nitrogenNeed: number // 0-100
  baseYield: number
  color: string
  isCoverCrop?: boolean
  nitrogenFixing?: boolean // Does this crop add nitrogen to soil?
  goodPredecessors?: CropType[] // Crops that should come before this one
  badPredecessors?: CropType[] // Crops that should NOT come before this one
}

export interface RotationEffect {
  type: "bonus" | "penalty" | "neutral"
  message: string
  soilHealthChange: number
  nutrientChange: number
  yieldMultiplier: number
}

export const SEASONS: Record<Season, { name: string; months: string; description: string }> = {
  spring: {
    name: "Spring",
    months: "Sep-Nov",
    description: "Main sowing season for summer crops",
  },
  summer: {
    name: "Summer",
    months: "Dec-Feb",
    description: "Growing season, high water demand",
  },
  autumn: {
    name: "Autumn",
    months: "Mar-May",
    description: "Harvest season + winter crop sowing",
  },
  winter: {
    name: "Winter",
    months: "Jun-Aug",
    description: "Winter crops growing, frost management",
  },
}

export const CROPS: Record<CropType, CropData> = {
  wheat: {
    id: "wheat",
    name: "Wheat",
    sowingSeason: ["autumn", "winter"],
    harvestSeason: ["summer"],
    growthDuration: 10,
    stages: [
      {
        name: "Germination",
        description: "Seeds sprouting",
        duration: 2,
        criticalNeeds: { irrigation: true },
      },
      {
        name: "Tillering",
        description: "Plant branching - NITROGEN CRITICAL",
        duration: 3,
        criticalNeeds: { nitrogen: true },
        alert: "Wheat entering tillering stage - nitrogen application critical for yield!",
      },
      {
        name: "Stem Elongation",
        description: "Rapid growth - IRRIGATION CRITICAL",
        duration: 2,
        criticalNeeds: { irrigation: true },
        alert: "Wheat stem elongation - ensure adequate water supply!",
      },
      {
        name: "Grain Fill",
        description: "Final maturation",
        duration: 3,
        criticalNeeds: {},
      },
    ],
    waterNeed: 70,
    nitrogenNeed: 80,
    baseYield: 1200,
    color: "#fbbf24",
    goodPredecessors: ["soy", "vetch", "clover"],
    badPredecessors: ["wheat"],
  },
  corn: {
    id: "corn",
    name: "Corn",
    sowingSeason: ["spring"],
    harvestSeason: ["summer", "autumn"],
    growthDuration: 10,
    stages: [
      {
        name: "Emergence",
        description: "Seedling stage",
        duration: 2,
        criticalNeeds: { irrigation: true },
      },
      {
        name: "V6-V8 Stage",
        description: "6-8 leaves - NITROGEN CRITICAL",
        duration: 2,
        criticalNeeds: { nitrogen: true },
        alert: "Corn at V6-V8 stage - nitrogen application critical for ear development!",
      },
      {
        name: "VT-R1 Pollination",
        description: "Tasseling/Silking - IRRIGATION CRITICAL",
        duration: 2,
        criticalNeeds: { irrigation: true },
        alert: "Corn entering critical pollination stage - ensure adequate water!",
      },
      {
        name: "Grain Fill",
        description: "Kernel development",
        duration: 4,
        criticalNeeds: { irrigation: true },
      },
    ],
    waterNeed: 85,
    nitrogenNeed: 90,
    baseYield: 1500,
    color: "#fcd34d",
    goodPredecessors: ["soy", "vetch"],
    badPredecessors: ["corn", "sunflower"],
  },
  soy: {
    id: "soy",
    name: "Soy",
    sowingSeason: ["spring", "summer"],
    harvestSeason: ["autumn", "winter"],
    growthDuration: 10,
    stages: [
      {
        name: "Emergence",
        description: "Seedling development",
        duration: 2,
        criticalNeeds: {},
      },
      {
        name: "Vegetative Growth",
        description: "Leaf and stem development",
        duration: 3,
        criticalNeeds: {},
      },
      {
        name: "R1-R3 Flowering",
        description: "Flowering/Pod formation - IRRIGATION CRITICAL",
        duration: 2,
        criticalNeeds: { irrigation: true },
        alert: "Soy flowering stage - water stress will reduce pod formation!",
      },
      {
        name: "R5-R6 Grain Fill",
        description: "Seed development",
        duration: 3,
        criticalNeeds: { irrigation: true },
      },
    ],
    waterNeed: 75,
    nitrogenNeed: 40,
    baseYield: 1000,
    color: "#84cc16",
    nitrogenFixing: true,
    goodPredecessors: ["wheat", "corn", "rye"],
    badPredecessors: ["soy"],
  },
  sunflower: {
    id: "sunflower",
    name: "Sunflower",
    sowingSeason: ["spring"],
    harvestSeason: ["summer", "autumn"],
    growthDuration: 9,
    stages: [
      {
        name: "Emergence",
        description: "Seedling stage",
        duration: 2,
        criticalNeeds: {},
      },
      {
        name: "Vegetative Growth",
        description: "Leaf development",
        duration: 3,
        criticalNeeds: { nitrogen: true },
      },
      {
        name: "Flowering",
        description: "Head formation - IRRIGATION CRITICAL",
        duration: 2,
        criticalNeeds: { irrigation: true },
        alert: "Sunflower flowering - water critical for seed development!",
      },
      {
        name: "Maturation",
        description: "Seed fill and drying",
        duration: 2,
        criticalNeeds: {},
      },
    ],
    waterNeed: 65,
    nitrogenNeed: 60,
    baseYield: 800,
    color: "#f59e0b",
    goodPredecessors: ["soy", "vetch"],
    badPredecessors: ["sunflower", "corn"],
  },
  vetch: {
    id: "vetch",
    name: "Vetch (Cover Crop)",
    sowingSeason: ["autumn", "winter"],
    harvestSeason: ["spring"],
    growthDuration: 6,
    stages: [
      {
        name: "Establishment",
        description: "Root development",
        duration: 3,
        criticalNeeds: {},
      },
      {
        name: "Growth",
        description: "Nitrogen fixation active",
        duration: 3,
        criticalNeeds: {},
      },
    ],
    waterNeed: 40,
    nitrogenNeed: 0,
    baseYield: 0,
    color: "#10b981",
    isCoverCrop: true,
    nitrogenFixing: true,
    goodPredecessors: [],
    badPredecessors: [],
  },
  rye: {
    id: "rye",
    name: "Rye (Cover Crop)",
    sowingSeason: ["autumn", "winter"],
    harvestSeason: ["spring"],
    growthDuration: 6,
    stages: [
      {
        name: "Establishment",
        description: "Root development",
        duration: 3,
        criticalNeeds: {},
      },
      {
        name: "Growth",
        description: "Soil structure improvement",
        duration: 3,
        criticalNeeds: {},
      },
    ],
    waterNeed: 35,
    nitrogenNeed: 30,
    baseYield: 0,
    color: "#059669",
    isCoverCrop: true,
    goodPredecessors: [],
    badPredecessors: [],
  },
  clover: {
    id: "clover",
    name: "Clover (Cover Crop)",
    sowingSeason: ["spring", "autumn"],
    harvestSeason: ["summer", "winter"],
    growthDuration: 5,
    stages: [
      {
        name: "Establishment",
        description: "Root development",
        duration: 2,
        criticalNeeds: {},
      },
      {
        name: "Growth",
        description: "Nitrogen fixation + erosion control",
        duration: 3,
        criticalNeeds: {},
      },
    ],
    waterNeed: 45,
    nitrogenNeed: 0,
    baseYield: 0,
    color: "#14b8a6",
    isCoverCrop: true,
    nitrogenFixing: true,
    goodPredecessors: [],
    badPredecessors: [],
  },
  fallow: {
    id: "fallow",
    name: "Fallow (Resting)",
    sowingSeason: [],
    harvestSeason: [],
    growthDuration: 0,
    stages: [],
    waterNeed: 0,
    nitrogenNeed: 0,
    baseYield: 0,
    color: "#a8a29e",
  },
}

export function calculateRotationEffect(previousCrop: CropType | null, newCrop: CropType): RotationEffect {
  if (!previousCrop || previousCrop === "fallow") {
    return {
      type: "neutral",
      message: "First crop on this plot",
      soilHealthChange: 0,
      nutrientChange: 0,
      yieldMultiplier: 1,
    }
  }

  const newCropData = CROPS[newCrop]
  const prevCropData = CROPS[previousCrop]

  // Cover crop benefits
  if (prevCropData.isCoverCrop) {
    const nitrogenBonus = prevCropData.nitrogenFixing ? 15 : 5
    return {
      type: "bonus",
      message: `Excellent! ${prevCropData.name} improved soil health and structure`,
      soilHealthChange: 10,
      nutrientChange: nitrogenBonus,
      yieldMultiplier: 1.15,
    }
  }

  // Check if same crop (monoculture penalty)
  if (previousCrop === newCrop) {
    return {
      type: "penalty",
      message: `Warning: Monoculture detected! Same crop reduces soil health and increases pest pressure`,
      soilHealthChange: -15,
      nutrientChange: -10,
      yieldMultiplier: 0.75,
    }
  }

  // Check good predecessors
  if (newCropData.goodPredecessors?.includes(previousCrop)) {
    const nitrogenBonus = prevCropData.nitrogenFixing ? 12 : 5
    return {
      type: "bonus",
      message: `Good rotation! ${prevCropData.name} → ${newCropData.name} improves soil health`,
      soilHealthChange: 8,
      nutrientChange: nitrogenBonus,
      yieldMultiplier: 1.2,
    }
  }

  // Check bad predecessors
  if (newCropData.badPredecessors?.includes(previousCrop)) {
    return {
      type: "penalty",
      message: `Poor rotation: ${prevCropData.name} → ${newCropData.name} may increase pest/disease pressure`,
      soilHealthChange: -8,
      nutrientChange: -5,
      yieldMultiplier: 0.85,
    }
  }

  // Neutral rotation
  return {
    type: "neutral",
    message: `Acceptable rotation: ${prevCropData.name} → ${newCropData.name}`,
    soilHealthChange: 0,
    nutrientChange: 0,
    yieldMultiplier: 1,
  }
}
