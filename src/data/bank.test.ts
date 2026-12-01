import { describe, it, expect } from 'vitest'
import { SUBJECTS } from './subjects'
import { validateBank } from './validateBank'
import { ALL_QUESTIONS } from './questions'

describe('ALL_QUESTIONS bank', () => {
  it('has no validation errors', () => {
    expect(validateBank(ALL_QUESTIONS)).toEqual([])
  })

  it('has at least 200 questions total', () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(200)
  })

  it('has at least 20 questions per subject', () => {
    for (const subject of SUBJECTS) {
      const count = ALL_QUESTIONS.filter((q) => q.subjectId === subject.id).length
      expect(count, `${subject.name} (${subject.id}) has ${count} questions`).toBeGreaterThanOrEqual(20)
    }
  })
})
