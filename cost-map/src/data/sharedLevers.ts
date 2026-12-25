import type { Lever } from '../model/types.ts'

/** Prices and conditions that are the same whichever method you pick. */
export const sharedLevers: Lever[] = [
  {
    id: 'powerPrice', label: 'Electricity price', unit: '$/MWh', base: 60, min: 10, max: 150, step: 1,
    help: 'What the plant or rock mill pays for power.',
    source: 'NETL sorbent study, case 0B-EB',
    better: { value: 36, why: 'Typical US wind power, $10 per GJ', source: 'Young, table S7' },
  },
  {
    id: 'powerCarbon', label: 'CO2 from electricity', unit: 'kg/MWh', base: 21, min: 0, max: 500, step: 1,
    help: 'Wind is about 21. The average US grid is about 356.',
    source: 'Young, table S7 (US wind, 5.9 kg per GJ)',
    assumption: 'We assume a plant would buy clean power, since the average grid can cancel out the benefit.',
    better: { value: 7, why: 'US nuclear power, 1.9 kg per GJ', source: 'Young, table S7' },
  },
  {
    id: 'gasPrice', label: 'Natural gas price', unit: '$/GJ', base: 4.19, min: 1, max: 15, step: 0.01,
    help: 'Two of the methods burn gas for heat and catch its CO2 too.',
    source: 'NETL solvent and sorbent studies',
    better: { value: 3, why: 'Low end of US prices', source: 'Young, table S9' },
  },
  {
    id: 'gasCarbon', label: 'Leaks from gas supply', unit: 'kg CO2e/GJ', base: 17.6, min: 0, max: 30, step: 0.1,
    help: 'Gas that escapes before it reaches the plant warms the climate as well.',
    source: 'Young, table S9 (United States)',
    better: { value: 12, why: "Germany's gas supply, the lowest in the study", source: 'Young, table S9' },
  },
  {
    id: 'returnRate', label: 'Return investors want', unit: '% a year', base: 10, min: 0, max: 20, step: 0.5,
    help: 'Paid on the build cost over 25 years. New technology usually has to pay more.',
    source: 'Young, table S10 (US median)',
    better: { value: 7.5, why: 'Low end for the US', source: 'Young, table S10' },
  },
  {
    id: 'storagePrice', label: 'Moving and storing CO2', unit: '$/ton stored', base: 10, min: 0, max: 50, step: 1,
    help: 'Piping the CO2 away and pumping it deep underground.',
    source: 'NETL solvent and sorbent studies',
    better: { value: 5, why: 'Low end for storage, with the plant right on top of it', source: 'Young, table S6' },
  },
]
