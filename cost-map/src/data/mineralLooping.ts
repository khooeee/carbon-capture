import { plantCost } from '../model/plantCost.ts'
import type { Method } from '../model/types.ts'

// Young supplement, first plant of its kind, 2019 dollars.
/** Nine cost items in table S1, in millions of dollars. The first is the mineral itself. */
const EQUIPMENT = 760 + 2.24 + 0.486 + 0.382 + 10.4 + 121 + 81.9 + 9.25 + 23.7
/** Allowances for the unexpected: 50% for new technology (table 3), 35% for the project (table S3). */
const PLANT = EQUIPMENT * 1.85
/** Owner's costs, spare parts and start-up capital (table S4). */
const OWNER = 1.095
const CAPACITY_MT = 1.111
/** 278 people at $64,900, plus 30% for indirect staff (tables S5 and S10), in millions. */
const STAFF = 278 * 0.0649 * 1.3
/** Maintenance 1.5% with 30% indirect staff, insurance 0.5%, local tax 0.5% (table S5). */
const UPKEEP = (0.015 * 1.3 + 0.005 + 0.005) / OWNER
/** 1.5 tons are compressed per ton captured, using 6.2 GJ (table S15). */
const STORED_PER_GJ = 0.5 / 6.2
const PETROL_GJ = 0.04

export const mineralLooping: Method = {
  id: 'mineral-looping',
  name: 'Mineral looping',
  summary: 'Crushed mineral is spread out in the open air to soak up CO2, then baked at about 700 °C and used again.',
  caveats: [
    'No plant of this size exists. The study rates the technology as early, so it adds a large allowance for surprises.',
    'This version uses magnesium minerals. Some companies use limestone, and their costs may differ.',
  ],
  uses: ['powerPrice', 'powerCarbon', 'gasPrice', 'gasCarbon', 'returnRate', 'storagePrice'],
  levers: [
    {
      id: 'mineralBuild', label: 'Build cost', unit: '$ per ton/year', base: 1840, min: 300, max: 4000, step: 1,
      help: 'About three quarters of the listed equipment cost is the mineral itself, bought up front.',
      source: 'Young, tables 3, S1, S3 and S4 (our sum)',
      better: { value: 1288, why: "Low end of the study's range, 30% less", source: 'Young, methods' },
    },
    {
      id: 'mineralGas', label: 'Gas used', unit: 'GJ/ton', base: 6.2, min: 3, max: 10, step: 0.01,
      help: 'Heat for the kiln.',
      source: 'Young, table S15',
      better: { value: 4.28, why: "The study's low estimate once the industry is large", source: 'Young, table S19' },
    },
    {
      id: 'mineralPower', label: 'Electricity used', unit: 'kWh/ton', base: 217, min: 50, max: 500, step: 1,
      help: 'Mostly for making oxygen and compressing CO2.',
      source: 'Young, table S15',
      better: { value: 189, why: "The study's low estimate once the industry is large", source: 'Young, table S19' },
    },
    {
      id: 'mineralUptime', label: 'Uptime', unit: '%', base: 90, min: 10, max: 100, step: 1,
      help: 'Share of the year the plant runs at full output.',
      source: 'Young, methods',
    },
  ],
  cost: (values) =>
    plantCost(
      {
        buildCost: values.mineralBuild!,
        staff: STAFF / CAPACITY_MT,
        upkeep: UPKEEP,
        uptimePercent: values.mineralUptime!,
        electricityKwh: values.mineralPower!,
        gasGj: values.mineralGas!,
        materials: 1 + PETROL_GJ * 20.5,
        stored: 1 + values.mineralGas! * STORED_PER_GJ,
        otherEmissions: (PETROL_GJ * 66.97) / 1000,
      },
      values,
    ),
}

export const mineralBuildFromStudy = (PLANT * OWNER) / CAPACITY_MT
