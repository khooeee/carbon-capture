import { plantCost } from '../model/plantCost.ts'
import type { Method } from '../model/types.ts'

/** The study uses 2020 dollars. US consumer prices: 255.7 in 2019, 258.8 in 2020. */
const TO_2019 = 255.7 / 258.8

// NETL solvent study, case 1, exhibits 5-10 and 5-11.
const NET_TONS = 903_970
const CAPACITY = NET_TONS / 0.85
const TOTAL_BUILD = 1_483_477_000
const STAFF = 3_507_504 + 3_186_268
const UPKEEP = 9_237_568 + 24_309_390 + 13_856_352
/** CO2 from the plant's own gas that is captured and stored, per GJ burned (exhibit 5-2). */
const STORED_PER_GJ = (1_411_282 / NET_TONS - 1) / 11.03

export const liquidSolvent: Method = {
  id: 'liquid-solvent',
  name: 'Liquid solvent',
  summary: 'Fans blow air through a liquid that grabs CO2. Heating to about 900 °C lets it go again.',
  caveats: [
    'The estimate is for a plant near 1 million tons a year. The study calls its own financing assumptions overly optimistic, so we use a higher rate.',
    'The study does not count gas leaks before the plant. We add them.',
  ],
  uses: ['gasPrice', 'gasCarbon', 'returnRate', 'storagePrice'],
  levers: [
    {
      id: 'solventBuild', label: 'Build cost', unit: '$ per ton/year', base: 1378, min: 300, max: 3000, step: 1,
      help: 'Cost to build, divided by the tons it could capture running all year.',
      source: 'NETL solvent study, exhibit 5-10',
      better: { value: 689, why: "Low end of the study's ±50% range", source: 'NETL solvent study, exhibit ES-1' },
    },
    {
      id: 'solventGas', label: 'Gas used', unit: 'GJ/ton', base: 11.03, min: 5, max: 15, step: 0.01,
      help: 'Heat for the kiln, plus power made on site.',
      source: 'NETL solvent study, exhibit 5-2',
      better: { value: 8.81, why: "The developer's own all-gas design", source: 'Keith, abstract' },
    },
    {
      id: 'solventMaterials', label: 'Chemicals and water', unit: '$/ton', base: 43.4, min: 0, max: 80, step: 0.1,
      help: 'Topping up the liquid and minerals that are lost, and disposing of waste.',
      source: 'NETL solvent study, exhibit 5-11',
      better: { value: 1.4, why: 'Another study assumes far smaller losses and cheaper chemicals', source: 'Young, table S15' },
    },
    {
      id: 'solventUptime', label: 'Uptime', unit: '%', base: 85, min: 10, max: 100, step: 1,
      help: 'Share of the year the plant runs at full output.',
      source: 'NETL solvent study',
      better: { value: 90, why: 'The assumption in another study', source: 'Young, methods' },
    },
  ],
  cost: (values) =>
    plantCost(
      {
        buildCost: values.solventBuild!,
        staff: (STAFF / CAPACITY) * TO_2019,
        upkeep: UPKEEP / TOTAL_BUILD,
        uptimePercent: values.solventUptime!,
        electricityKwh: 0,
        gasGj: values.solventGas!,
        materials: values.solventMaterials!,
        stored: 1 + values.solventGas! * STORED_PER_GJ,
      },
      values,
    ),
}
