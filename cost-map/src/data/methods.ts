import type { Method } from '../model/types.ts'
import { liquidSolvent } from './liquidSolvent.ts'
import { mineralLooping } from './mineralLooping.ts'
import { rockWeathering } from './rockWeathering.ts'
import { solidSorbent } from './solidSorbent.ts'

export const methods: Method[] = [liquidSolvent, solidSorbent, mineralLooping, rockWeathering]
