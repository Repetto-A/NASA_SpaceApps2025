import type { RegionId } from "./region"
import type { Season } from "./crops"

export type EventType = "frost" | "drought" | "flood" | "heatwave" | "pest" | "disease" | "wind" | "hail"

export interface EnvironmentalEvent {
  id: string
  type: EventType
  name: string
  description: string
  severity: "low" | "medium" | "high" | "critical"
  effects: {
    cropHealthChange?: number
    waterChange?: number
    nutrientChange?: number
    soilHealthChange?: number
    yieldMultiplier?: number
    moneyChange?: number
  }
  mitigationCost?: number
  mitigationEffectiveness?: number // 0-1, how much mitigation reduces damage
  canMitigate: boolean
  duration: number // turns
}

export interface EventProbability {
  eventType: EventType
  probability: number // 0-1
  seasons: Season[]
  regions: RegionId[]
}

// Region and season-specific event probabilities
export const EVENT_PROBABILITIES: EventProbability[] = [
  {
    eventType: "frost",
    probability: 0.4,
    seasons: ["autumn", "winter", "spring"],
    regions: ["pampas", "patagonia"],
  },
  {
    eventType: "drought",
    probability: 0.35,
    seasons: ["summer", "autumn"],
    regions: ["cuyo", "noa"],
  },
  {
    eventType: "flood",
    probability: 0.3,
    seasons: ["spring", "summer"],
    regions: ["mesopotamia", "pampas"],
  },
  {
    eventType: "heatwave",
    probability: 0.25,
    seasons: ["summer"],
    regions: ["cuyo", "noa", "pampas"],
  },
  {
    eventType: "pest",
    probability: 0.3,
    seasons: ["spring", "summer"],
    regions: ["pampas", "mesopotamia", "noa"],
  },
  {
    eventType: "disease",
    probability: 0.25,
    seasons: ["spring", "autumn"],
    regions: ["mesopotamia", "pampas"],
  },
  {
    eventType: "wind",
    probability: 0.35,
    seasons: ["spring", "summer", "autumn"],
    regions: ["patagonia", "pampas"],
  },
  {
    eventType: "hail",
    probability: 0.2,
    seasons: ["spring", "summer"],
    regions: ["pampas", "cuyo"],
  },
]

// Event definitions by type and severity
export const EVENTS: Record<EventType, Record<string, EnvironmentalEvent>> = {
  frost: {
    light: {
      id: "frost-light",
      type: "frost",
      name: "Light Frost",
      description: "Overnight temperatures dropped below 0°C, causing minor crop damage",
      severity: "low",
      effects: {
        cropHealthChange: -8,
        yieldMultiplier: 0.95,
      },
      canMitigate: true,
      mitigationCost: 150,
      mitigationEffectiveness: 0.7,
      duration: 1,
    },
    moderate: {
      id: "frost-moderate",
      type: "frost",
      name: "Moderate Frost",
      description: "Extended frost period damaged sensitive crops and young plants",
      severity: "medium",
      effects: {
        cropHealthChange: -18,
        yieldMultiplier: 0.85,
      },
      canMitigate: true,
      mitigationCost: 250,
      mitigationEffectiveness: 0.6,
      duration: 1,
    },
    severe: {
      id: "frost-severe",
      type: "frost",
      name: "Severe Frost",
      description: "Hard freeze destroyed flowering crops and caused widespread damage",
      severity: "high",
      effects: {
        cropHealthChange: -30,
        yieldMultiplier: 0.65,
        moneyChange: -200,
      },
      canMitigate: true,
      mitigationCost: 400,
      mitigationEffectiveness: 0.5,
      duration: 2,
    },
  },
  drought: {
    light: {
      id: "drought-light",
      type: "drought",
      name: "Dry Spell",
      description: "Below-average rainfall for 2 weeks, soil moisture declining",
      severity: "low",
      effects: {
        waterChange: -20,
        cropHealthChange: -10,
        yieldMultiplier: 0.92,
      },
      canMitigate: true,
      mitigationCost: 200,
      mitigationEffectiveness: 0.8,
      duration: 2,
    },
    moderate: {
      id: "drought-moderate",
      type: "drought",
      name: "Drought",
      description: "Extended dry period causing significant water stress in crops",
      severity: "medium",
      effects: {
        waterChange: -35,
        cropHealthChange: -20,
        soilHealthChange: -10,
        yieldMultiplier: 0.75,
      },
      canMitigate: true,
      mitigationCost: 350,
      mitigationEffectiveness: 0.7,
      duration: 3,
    },
    severe: {
      id: "drought-severe",
      type: "drought",
      name: "Severe Drought",
      description: "Extreme drought conditions, crops wilting, soil cracking",
      severity: "critical",
      effects: {
        waterChange: -50,
        cropHealthChange: -40,
        soilHealthChange: -20,
        yieldMultiplier: 0.5,
        moneyChange: -300,
      },
      canMitigate: true,
      mitigationCost: 600,
      mitigationEffectiveness: 0.6,
      duration: 4,
    },
  },
  flood: {
    light: {
      id: "flood-light",
      type: "flood",
      name: "Heavy Rainfall",
      description: "Excessive rain causing waterlogging in low-lying areas",
      severity: "low",
      effects: {
        waterChange: 30,
        nutrientChange: -10,
        cropHealthChange: -8,
        yieldMultiplier: 0.93,
      },
      canMitigate: true,
      mitigationCost: 180,
      mitigationEffectiveness: 0.7,
      duration: 1,
    },
    moderate: {
      id: "flood-moderate",
      type: "flood",
      name: "Flooding",
      description: "Significant flooding submerging parts of fields, nutrient runoff",
      severity: "medium",
      effects: {
        waterChange: 50,
        nutrientChange: -25,
        soilHealthChange: -15,
        cropHealthChange: -22,
        yieldMultiplier: 0.8,
      },
      canMitigate: true,
      mitigationCost: 300,
      mitigationEffectiveness: 0.6,
      duration: 2,
    },
    severe: {
      id: "flood-severe",
      type: "flood",
      name: "Severe Flooding",
      description: "Catastrophic flooding destroying crops and eroding topsoil",
      severity: "critical",
      effects: {
        waterChange: 70,
        nutrientChange: -40,
        soilHealthChange: -30,
        cropHealthChange: -45,
        yieldMultiplier: 0.4,
        moneyChange: -400,
      },
      canMitigate: false,
      duration: 3,
    },
  },
  heatwave: {
    light: {
      id: "heatwave-light",
      type: "heatwave",
      name: "Hot Weather",
      description: "Above-average temperatures increasing water demand",
      severity: "low",
      effects: {
        waterChange: -15,
        cropHealthChange: -7,
        yieldMultiplier: 0.95,
      },
      canMitigate: true,
      mitigationCost: 150,
      mitigationEffectiveness: 0.8,
      duration: 1,
    },
    moderate: {
      id: "heatwave-moderate",
      type: "heatwave",
      name: "Heatwave",
      description: "Extreme heat causing heat stress and accelerated water loss",
      severity: "medium",
      effects: {
        waterChange: -30,
        cropHealthChange: -18,
        yieldMultiplier: 0.82,
      },
      canMitigate: true,
      mitigationCost: 280,
      mitigationEffectiveness: 0.7,
      duration: 2,
    },
    severe: {
      id: "heatwave-severe",
      type: "heatwave",
      name: "Extreme Heatwave",
      description: "Record-breaking temperatures causing crop failure and soil degradation",
      severity: "high",
      effects: {
        waterChange: -45,
        cropHealthChange: -35,
        soilHealthChange: -15,
        yieldMultiplier: 0.6,
        moneyChange: -250,
      },
      canMitigate: true,
      mitigationCost: 500,
      mitigationEffectiveness: 0.6,
      duration: 3,
    },
  },
  pest: {
    light: {
      id: "pest-light",
      type: "pest",
      name: "Pest Pressure",
      description: "Increased insect activity detected in fields",
      severity: "low",
      effects: {
        cropHealthChange: -10,
        yieldMultiplier: 0.93,
      },
      canMitigate: true,
      mitigationCost: 120,
      mitigationEffectiveness: 0.85,
      duration: 1,
    },
    moderate: {
      id: "pest-moderate",
      type: "pest",
      name: "Pest Outbreak",
      description: "Significant pest infestation damaging crops",
      severity: "medium",
      effects: {
        cropHealthChange: -22,
        yieldMultiplier: 0.78,
        moneyChange: -150,
      },
      canMitigate: true,
      mitigationCost: 250,
      mitigationEffectiveness: 0.75,
      duration: 2,
    },
    severe: {
      id: "pest-severe",
      type: "pest",
      name: "Severe Pest Infestation",
      description: "Massive pest outbreak threatening entire harvest",
      severity: "high",
      effects: {
        cropHealthChange: -40,
        yieldMultiplier: 0.55,
        moneyChange: -300,
      },
      canMitigate: true,
      mitigationCost: 450,
      mitigationEffectiveness: 0.65,
      duration: 2,
    },
  },
  disease: {
    light: {
      id: "disease-light",
      type: "disease",
      name: "Fungal Spots",
      description: "Minor fungal disease detected on leaves",
      severity: "low",
      effects: {
        cropHealthChange: -12,
        yieldMultiplier: 0.92,
      },
      canMitigate: true,
      mitigationCost: 140,
      mitigationEffectiveness: 0.8,
      duration: 1,
    },
    moderate: {
      id: "disease-moderate",
      type: "disease",
      name: "Crop Disease",
      description: "Disease spreading through fields, affecting yield potential",
      severity: "medium",
      effects: {
        cropHealthChange: -25,
        yieldMultiplier: 0.75,
        moneyChange: -180,
      },
      canMitigate: true,
      mitigationCost: 300,
      mitigationEffectiveness: 0.7,
      duration: 2,
    },
    severe: {
      id: "disease-severe",
      type: "disease",
      name: "Epidemic",
      description: "Severe disease epidemic threatening crop survival",
      severity: "critical",
      effects: {
        cropHealthChange: -45,
        soilHealthChange: -10,
        yieldMultiplier: 0.45,
        moneyChange: -350,
      },
      canMitigate: true,
      mitigationCost: 550,
      mitigationEffectiveness: 0.6,
      duration: 3,
    },
  },
  wind: {
    light: {
      id: "wind-light",
      type: "wind",
      name: "Strong Winds",
      description: "High winds causing minor crop lodging",
      severity: "low",
      effects: {
        cropHealthChange: -8,
        yieldMultiplier: 0.94,
      },
      canMitigate: true,
      mitigationCost: 100,
      mitigationEffectiveness: 0.6,
      duration: 1,
    },
    moderate: {
      id: "wind-moderate",
      type: "wind",
      name: "Windstorm",
      description: "Severe winds flattening crops and causing structural damage",
      severity: "medium",
      effects: {
        cropHealthChange: -20,
        soilHealthChange: -8,
        yieldMultiplier: 0.8,
        moneyChange: -120,
      },
      canMitigate: true,
      mitigationCost: 200,
      mitigationEffectiveness: 0.5,
      duration: 1,
    },
    severe: {
      id: "wind-severe",
      type: "wind",
      name: "Extreme Windstorm",
      description: "Destructive winds causing widespread crop damage and soil erosion",
      severity: "high",
      effects: {
        cropHealthChange: -35,
        soilHealthChange: -20,
        yieldMultiplier: 0.6,
        moneyChange: -280,
      },
      canMitigate: false,
      duration: 1,
    },
  },
  hail: {
    light: {
      id: "hail-light",
      type: "hail",
      name: "Light Hail",
      description: "Small hail causing minor leaf damage",
      severity: "low",
      effects: {
        cropHealthChange: -12,
        yieldMultiplier: 0.91,
      },
      canMitigate: false,
      duration: 1,
    },
    moderate: {
      id: "hail-moderate",
      type: "hail",
      name: "Hailstorm",
      description: "Damaging hail shredding leaves and breaking stems",
      severity: "medium",
      effects: {
        cropHealthChange: -28,
        yieldMultiplier: 0.72,
        moneyChange: -200,
      },
      canMitigate: false,
      duration: 1,
    },
    severe: {
      id: "hail-severe",
      type: "hail",
      name: "Severe Hailstorm",
      description: "Catastrophic hail destroying crops and damaging infrastructure",
      severity: "critical",
      effects: {
        cropHealthChange: -50,
        yieldMultiplier: 0.35,
        moneyChange: -500,
      },
      canMitigate: false,
      duration: 1,
    },
  },
}

export function generateRandomEvent(region: RegionId, season: Season): EnvironmentalEvent | null {
  // Find applicable event types for this region and season
  const applicableEvents = EVENT_PROBABILITIES.filter(
    (ep) => ep.regions.includes(region) && ep.seasons.includes(season),
  )

  if (applicableEvents.length === 0) return null

  // Roll for event occurrence (30% base chance)
  if (Math.random() > 0.3) return null

  // Select random event type from applicable events
  const selectedEventProb = applicableEvents[Math.floor(Math.random() * applicableEvents.length)]

  // Check if this specific event occurs
  if (Math.random() > selectedEventProb.probability) return null

  // Determine severity (weighted towards lower severity)
  const severityRoll = Math.random()
  let severity: "light" | "moderate" | "severe"
  if (severityRoll < 0.6) {
    severity = "light"
  } else if (severityRoll < 0.9) {
    severity = "moderate"
  } else {
    severity = "severe"
  }

  return EVENTS[selectedEventProb.eventType][severity]
}
