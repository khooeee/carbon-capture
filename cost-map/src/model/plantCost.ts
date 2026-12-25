import { netCost } from './netCost.ts'
import type { Cost, Values } from './types.ts'
import { yearlyCharge } from './yearlyCharge.ts'

interface Plant {
  /** Dollars per ton of yearly capacity, running all year. */
  buildCost: number
  /** Dollars of staff cost per ton of yearly capacity. */
  staff: number
  /** Repairs, insurance and property tax each year, as a share of the build cost. */
  upkeep: number
  uptimePercent: number
  electricityKwh: number
  gasGj: number
  /** Dollars of chemicals, water and waste per ton captured. */
  materials: number
  /** Tons stored per ton captured from the air, including CO2 from burning gas on site. */
  stored: number
  /** Tons emitted per ton captured, beyond electricity and gas supply. */
  otherEmissions?: number
}

/** Cost per net ton for a method that is an industrial plant. */
export function plantCost(plant: Plant, market: Values): Cost {
  const uptime = plant.uptimePercent / 100
  const { returnRate, powerPrice, powerCarbon, gasPrice, gasCarbon, storagePrice } = market as Record<string, number>
  const emitted =
    (plant.electricityKwh * powerCarbon!) / 1e6 +
    (plant.gasGj * gasCarbon!) / 1000 +
    (plant.otherEmissions ?? 0)
  return netCost(
    {
      build: (plant.buildCost * yearlyCharge(returnRate!)) / uptime,
      running: (plant.staff + plant.buildCost * plant.upkeep) / uptime,
      energy: (plant.electricityKwh * powerPrice!) / 1000 + plant.gasGj * gasPrice!,
      materials: plant.materials,
      storage: plant.stored * storagePrice!,
    },
    emitted,
  )
}
