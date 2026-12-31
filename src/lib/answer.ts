export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[^a-zа-я0-9]/gi, '')
}

export function isAcceptedAnswer(value: string, answers: string[]): boolean {
  const normalized = normalizeAnswer(value)
  if (!normalized) return false
  return answers.some((answer) => normalizeAnswer(answer) === normalized)
}
