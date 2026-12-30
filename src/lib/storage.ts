import { GIFTS } from '../data/gifts'

export type GiftStatus = 'planned' | 'used'

export interface AdventState {
  opened: number[]
  statuses: Record<string, GiftStatus>
  previewMode: boolean
}

const STORAGE_KEY = 'winter-advent-impressions-v2'
const VALID_IDS = new Set(GIFTS.map((gift) => gift.id))

const DEFAULT_STATE: AdventState = {
  opened: [],
  statuses: {},
  previewMode: true,
}

function isGiftStatus(value: unknown): value is GiftStatus {
  return value === 'planned' || value === 'used'
}

export function loadState(): AdventState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...DEFAULT_STATE, opened: [], statuses: {} }

    const parsed = JSON.parse(raw) as Partial<AdventState>
    const opened = Array.isArray(parsed.opened)
      ? parsed.opened.filter((id): id is number => Number.isInteger(id) && VALID_IDS.has(id))
      : []
    const statuses: Record<string, GiftStatus> = {}

    if (parsed.statuses && typeof parsed.statuses === 'object') {
      for (const [key, value] of Object.entries(parsed.statuses)) {
        if (VALID_IDS.has(Number(key)) && isGiftStatus(value)) statuses[key] = value
      }
    }

    return {
      opened,
      statuses,
      previewMode: parsed.previewMode !== false,
    }
  } catch {
    return { ...DEFAULT_STATE, opened: [], statuses: {} }
  }
}

export function saveState(state: AdventState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Private mode or blocked storage should not break the calendar.
  }
}
