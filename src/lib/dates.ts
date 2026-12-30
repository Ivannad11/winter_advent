import { CALENDAR } from '../data/gifts'

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function unlockDate(day: number): Date {
  return new Date(CALENDAR.year, 0, day)
}

export function isDayUnlocked(day: number, previewMode: boolean, now = new Date()): boolean {
  if (previewMode) return true
  return startOfDay(now) >= unlockDate(day)
}

export function formatUnlockLabel(day: number): string {
  return `Откроется ${day} января`
}
