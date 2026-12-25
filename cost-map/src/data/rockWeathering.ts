import { netCost } from '../model/netCost.ts'
import type { Method } from '../model/types.ts'

export const rockWeathering: Method = {
  id: 'rock-weathering',
  name: 'Rock weathering',
  summary: 'Crushed basalt is spread on farmland. Rain and soil dissolve it, which turns CO2 into bicarbonate.',
  caveats: [
    'The starting point is a computer model of US farmland, not a measurement. A four-year US field trial found signs of about 53 kg per ton of rock, before subtracting emissions.',
    'Transport counts fuel or power only, not drivers or trucks. The price of the mill and the cost of proving the removal are missing. Real costs will be higher.',
    'The CO2 figure already subtracts emissions from mining, grinding and transport, so the electricity CO2 setting does not change it.',
  ],
  uses: ['powerPrice'],
  levers: [
    {
      id: 'rockYield', label: 'CO2 removed per ton of rock', unit: 'kg', base: 175, min: 20, max: 300, step: 1,
      help: 'Depends on the rock, soil, rain and how finely it is ground.',
      source: 'Beerling 2020, table 1 (US: 0.11 Gt removed with 0.63 Gt of rock)',
      better: { value: 300, why: 'The most basalt could remove, before subtracting emissions', source: 'Europe study, 0.3 t per ton of basalt' },
    },
    {
      id: 'rockMining', label: 'Mining', unit: '$/ton of rock', base: 6.99, min: 0, max: 30, step: 0.01,
      help: 'Digging the rock out and crushing it roughly.',
      source: 'Beerling 2020 supplement, section 2.2 (US)',
    },
    {
      id: 'rockGrinding', label: 'Grinding', unit: 'kWh/ton of rock', base: 20.3, min: 5, max: 90, step: 0.1,
      help: 'Finer powder dissolves faster but takes more power. This is for grains of about 0.1 mm.',
      source: 'Frontiers grinding study, Bond formula (our calculation, 1 mm to 0.1 mm)',
      better: { value: 12.6, why: 'Start from quarry dust that is already fine', source: 'Frontiers grinding study, 0.3 mm to 0.1 mm' },
    },
    {
      id: 'rockTransport', label: 'Transport', unit: '$/ton of rock', base: 1.74, min: 0, max: 60, step: 0.01,
      help: 'Fuel or power only, so this is too low. Try raising it.',
      source: 'Beerling 2020 supplement, table S11 (US average trip, $69.4 for 40 tons)',
    },
    {
      id: 'rockSpreading', label: 'Spreading', unit: '$/ton of rock', base: 15.18, min: 0, max: 40, step: 0.01,
      help: 'Same machines farmers use to spread lime.',
      source: 'Beerling 2020 supplement, section 2.2',
    },
  ],
  cost: (values) => {
    const rockTons = 1000 / values.rockYield!
    return netCost(
      {
        running: rockTons * (values.rockTransport! + values.rockSpreading!),
        energy: (rockTons * values.rockGrinding! * values.powerPrice!) / 1000,
        materials: rockTons * values.rockMining!,
      },
      0,
    )
  },
}
