/** Lever settings by lever id. */
export type Values = Record<string, number>

export interface Lever {
  id: string
  label: string
  unit: string
  /** Starting value, taken from `source` unless `assumption` says otherwise. */
  base: number
  min: number
  max: number
  step: number
  help: string
  source: string
  assumption?: string
  /** The best value a published study gives, used to rank improvements. */
  better?: { value: number; why: string; source: string }
}

export type PartId = 'build' | 'running' | 'energy' | 'materials' | 'storage' | 'emissions'

export interface Cost {
  /** 2019 dollars per net ton, by part. Empty when nothing is removed on balance. */
  parts: Partial<Record<PartId, number>>
  /** Tons of CO2 the method emits for each ton it captures. */
  emitted: number
  /** 2019 dollars per net ton, or null when it emits as much as it captures. */
  total: number | null
}

export interface Method {
  id: string
  name: string
  summary: string
  /** What the source study leaves out or gets wrong for our purpose. */
  caveats: string[]
  levers: Lever[]
  /** Ids of the shared levers that affect this method. */
  uses: string[]
  cost: (values: Values) => Cost
}
