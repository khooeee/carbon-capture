import type { PartId } from '../model/types.ts'

/** Order and names of the cost parts. The order also fixes each part's color. */
export const parts: { id: PartId; name: string }[] = [
  { id: 'build', name: 'Building it' },
  { id: 'running', name: 'Running it' },
  { id: 'energy', name: 'Energy' },
  { id: 'materials', name: 'Materials' },
  { id: 'storage', name: 'Storing the CO2' },
  { id: 'emissions', name: 'Making up for its own emissions' },
]
