import type { Question } from '../types'
import { SUBJECTS } from './subjects'

const VALID_SUBJECT_IDS = new Set(SUBJECTS.map((s) => s.id))

export function validateBank(bank: Question[]): string[] {
  const errors: string[] = []
  const seenIds = new Set<string>()

  for (const q of bank) {
    if (seenIds.has(q.id)) {
      errors.push(`duplicate id: ${q.id}`)
    }
    seenIds.add(q.id)

    if (!VALID_SUBJECT_IDS.has(q.subjectId)) {
      errors.push(`${q.id}: unknown subjectId "${q.subjectId}"`)
    }

    if (!Array.isArray(q.choices) || q.choices.length !== 5) {
      errors.push(`${q.id}: must have exactly 5 choices`)
    }

    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 4) {
      errors.push(`${q.id}: correctIndex out of range`)
    }

    if (!q.stem.trim()) {
      errors.push(`${q.id}: empty stem`)
    }

    if (!q.explanation.trim()) {
      errors.push(`${q.id}: empty explanation`)
    }
  }

  return errors
}
