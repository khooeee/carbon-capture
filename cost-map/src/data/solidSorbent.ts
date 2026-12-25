import { plantCost } from '../model/plantCost.ts'
import type { Method } from '../model/types.ts'

// NETL sorbent study, case 0B-EB, exhibits 6-9 and 6-10. Already in 2019 dollars.
const CAPACITY = 100_000 / 0.85
const TOTAL_BUILD = 174_686_000
const STAFF = 3_507_504 + 1_143_953
const UPKEEP = 1_068_306 + 2_811_333 + 1_602_460
const WATER = (35_836 + 30_901) / 100_000
/** The study's $4.00 per cubic foot and $0.20 per kg imply 20 kg per cubic foot. */
const KG_PER_CUBIC_FOOT = 20
const SORBENT_PER_CAPACITY = (62_203 * KG_PER_CUBIC_FOOT) / CAPACITY
const DISPOSAL_PER_KG = 0.86 / KG_PER_CUBIC_FOOT

export const solidSorbent: Method = {
  id: 'solid-sorbent',
  name: 'Solid sorbent',
  summary: 'Air passes over a solid that soaks up CO2 like a sponge. Heating to about 100 °C wrings it out.',
  caveats: [
    'The estimate is for 100,000 tons a year on electricity alone. The study calls its own assumptions fairly optimistic.',
    'The study prices the sponge material at $0.20 per kg, a generic figure. We use a price quoted for air capture instead.',
    'The better values come from different designs, so one plant may not reach all of them. A heat pump would also add build cost we leave out.',
  ],
  uses: ['powerPrice', 'powerCarbon', 'returnRate', 'storagePrice'],
  levers: [
    {
      id: 'sorbentBuild', label: 'Build cost', unit: '$ per ton/year', base: 1485, min: 300, max: 6000, step: 1,
      help: 'Cost to build, divided by the tons it could capture running all year.',
      source: 'NETL sorbent study, exhibit 6-9',
      better: { value: 742, why: "Low end of the study's ±50% range", source: 'NETL sorbent study, section 6.2.2' },
    },
    {
      id: 'sorbentFans', label: 'Power for fans and pumps', unit: 'kWh/ton', base: 2267, min: 100, max: 4000, step: 1,
      help: 'Air is only about 0.04% CO2, so a huge amount has to be moved.',
      source: 'NETL sorbent study, exhibit 6-3',
      better: { value: 275, why: 'A design that lets air through far more easily', source: 'Young, table S15' },
    },
    {
      id: 'sorbentHeat', label: 'Power for heat', unit: 'kWh/ton', base: 1453, min: 200, max: 4000, step: 1,
      help: 'Releases the CO2 from the material.',
      source: 'NETL sorbent study, exhibit 6-3 (electric boiler)',
      better: { value: 727, why: 'A heat pump, which gives two units of heat per unit of power', source: 'Young, table S9' },
    },
    {
      id: 'sorbentPrice', label: 'Material price', unit: '$/kg', base: 16, min: 0.2, max: 100, step: 0.1,
      help: 'Published prices run from $15 to $100 per kg.',
      source: 'NETL sorbent study, exhibit 2-8',
      better: { value: 7.6, why: 'Estimated bulk price of one commercial material', source: 'Young, table S1' },
    },
    {
      id: 'sorbentLife', label: 'Material life', unit: 'years', base: 3, min: 0.25, max: 5, step: 0.25,
      help: 'Published lifetimes run from three months to five years.',
      source: 'NETL sorbent study, exhibit 2-8',
      better: { value: 5, why: 'Longest published life', source: 'NETL sorbent study, exhibit 2-8' },
    },
    {
      id: 'sorbentUptime', label: 'Uptime', unit: '%', base: 85, min: 10, max: 100, step: 1,
      help: 'Share of the year the plant runs at full output.',
      source: 'NETL sorbent study',
      better: { value: 90, why: 'The assumption in another study', source: 'Young, methods' },
    },
  ],
  cost: (values) => {
    const sorbentKg = SORBENT_PER_CAPACITY / values.sorbentLife!
    return plantCost(
      {
        buildCost: values.sorbentBuild!,
        staff: STAFF / CAPACITY,
        upkeep: UPKEEP / TOTAL_BUILD,
        uptimePercent: values.sorbentUptime!,
        electricityKwh: values.sorbentFans! + values.sorbentHeat!,
        gasGj: 0,
        materials: sorbentKg * (values.sorbentPrice! + DISPOSAL_PER_KG) + WATER,
        stored: 1,
      },
      values,
    )
  },
}
