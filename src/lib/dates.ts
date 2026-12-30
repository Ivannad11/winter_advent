import { CALENDAR, type Gift } from '../data/gifts'

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function unlockDate(day: number): Date {
  return new Date(CALENDAR.year, 0, day)
}

export function isGiftUnlocked(gift: Gift, previewMode: boolean, now = new Date()): boolean {
  if (previewMode) return true
  return startOfDay(now) >= unlockDate(gift.unlockDay)
}

export function formatUnlockLabel(gift: Gift): string {
  return `Откроется ${gift.dateLabel}`
}
