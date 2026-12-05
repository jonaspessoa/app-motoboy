import type { Region } from '../types'
import { mockRegions } from '../data/mockRegions'

export interface DemandProvider {
  getRegions(): Promise<Region[]>
  getRegionById(id: string): Promise<Region | null>
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

const mockProvider: DemandProvider = {
  async getRegions() {
    await delay(150)
    return mockRegions
  },

  async getRegionById(id) {
    await delay(100)
    return mockRegions.find((region) => region.id === id) ?? null
  },
}

export const demandService: DemandProvider = mockProvider
