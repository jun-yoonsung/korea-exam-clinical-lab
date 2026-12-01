import { describe, it, expect } from 'vitest'
import type { Question } from '../types'
import { validateBank } from './validateBank'

function makeQuestion(overrides: Partial<Question> = {}): Question {
  return {
    id: 'q1',
    subjectId: 'chemistry',
    stem: '다음 중 옳은 것은?',
    choices: ['A', 'B', 'C', 'D', 'E'],
    correctIndex: 0,
    explanation: '해설입니다.',
    ...overrides,
  }
}

describe('validateBank', () => {
  it('returns no errors for a well-formed bank', () => {
    const bank = [makeQuestion({ id: 'q1' }), makeQuestion({ id: 'q2' })]
    expect(validateBank(bank)).toEqual([])
  })

  it('reports duplicate ids', () => {
    const bank = [makeQuestion({ id: 'dup' }), makeQuestion({ id: 'dup' })]
    const errors = validateBank(bank)
    expect(errors.some((e) => e.includes('dup'))).toBe(true)
  })

  it('reports correctIndex out of range', () => {
    const bad = makeQuestion({ id: 'bad', correctIndex: 9 as unknown as 0 })
    const errors = validateBank([bad])
    expect(errors.some((e) => e.includes('bad'))).toBe(true)
  })

  it('reports an unknown subjectId', () => {
    const bad = makeQuestion({ id: 'bad2', subjectId: 'astrology' as unknown as Question['subjectId'] })
    const errors = validateBank([bad])
    expect(errors.some((e) => e.includes('bad2'))).toBe(true)
  })
})
