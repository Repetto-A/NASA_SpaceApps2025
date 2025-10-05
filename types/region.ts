export type RegionId = "pampa" | "noa" | "nea" | "cuyo" | "patagonia"

export interface RegionData {
  id: RegionId
  name: string
  description: string
  characteristics: {
    soilFertility: number // 0-100
    rainfall: number // 0-100
    irrigationNeed: number // 0-100
    temperature: "hot" | "moderate" | "cold"
  }
  crops: string[]
  risks: string[]
  color: string
}

export const REGIONS: Record<RegionId, RegionData> = {
  pampa: {
    id: "pampa",
    name: "Pampa Húmeda/Núcleo",
    description: "Buenos Aires, Santa Fe south, Córdoba southeast",
    characteristics: {
      soilFertility: 85,
      rainfall: 70,
      irrigationNeed: 30,
      temperature: "moderate",
    },
    crops: ["Soy", "Wheat", "Corn", "Sunflower"],
    risks: ["Flooding", "Drought periods"],
    color: "#4ade80",
  },
  noa: {
    id: "noa",
    name: "NOA - Northwest",
    description: "Tucumán, Salta, Jujuy",
    characteristics: {
      soilFertility: 60,
      rainfall: 40,
      irrigationNeed: 80,
      temperature: "hot",
    },
    crops: ["Sugarcane", "Citrus", "Beans", "Tobacco"],
    risks: ["Drought", "Heat waves"],
    color: "#fb923c",
  },
  nea: {
    id: "nea",
    name: "NEA - Northeast",
    description: "Corrientes, Chaco, Formosa, Misiones",
    characteristics: {
      soilFertility: 65,
      rainfall: 90,
      irrigationNeed: 20,
      temperature: "hot",
    },
    crops: ["Rice", "Yerba Mate", "Tea", "Citrus"],
    risks: ["Flooding", "High humidity", "Fungal diseases"],
    color: "#22d3ee",
  },
  cuyo: {
    id: "cuyo",
    name: "Cuyo",
    description: "Mendoza, San Juan, San Luis",
    characteristics: {
      soilFertility: 55,
      rainfall: 25,
      irrigationNeed: 95,
      temperature: "hot",
    },
    crops: ["Grapes", "Olives", "Fruit trees", "Vegetables"],
    risks: ["Drought", "Frost", "Hail"],
    color: "#a78bfa",
  },
  patagonia: {
    id: "patagonia",
    name: "Patagonia",
    description: "Río Negro, Neuquén valleys",
    characteristics: {
      soilFertility: 50,
      rainfall: 35,
      irrigationNeed: 70,
      temperature: "cold",
    },
    crops: ["Apples", "Berries", "Sheep", "Cherries"],
    risks: ["Frost", "Short growing season", "Cold temperatures"],
    color: "#818cf8",
  },
}
