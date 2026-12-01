import { describe, it, expect } from 'vitest'
import type { Question } from '../types'
import { pickQuiz, scoreQuiz } from './engine'

function makeBank(n: number, subjectId: Question['subjectId'] = 'chemistry'): Question[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `${subjectId}-${i}`,
    subjectId,
    stem: `question ${i}`,
    choices: ['a', 'b', 'c', 'd', 'e'] as [string, string, string, string, string],
    correctIndex: 0 as const,
    explanation: 'exp',
  }))
}

describe('pickQuiz', () => {
  it('never returns duplicate ids', () => {
    const bank = makeBank(30)
    const picked = pickQuiz(bank, { subjectIds: 'all', count: 15 })
    const ids = picked.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('caps to the available pool size when count exceeds it', () => {
    const bank = makeBank(5)
    const picked = pickQuiz(bank, { subjectIds: 'all', count: 50 })
    expect(picked.length).toBe(5)
  })

  it('only returns questions from the requested subjects', () => {
    const bank = [...makeBank(5, 'chemistry'), ...makeBank(5, 'hematology')]
    const picked = pickQuiz(bank, { subjectIds: ['hematology'], count: 10 })
    expect(picked.every((q) => q.subjectId === 'hematology')).toBe(true)
  })
})

describe('scoreQuiz', () => {
  it('returns correct: 0 and no divide-by-zero for all-null answers', () => {
    const bank = makeBank(3)
    const result = scoreQuiz(bank, [null, null, null])
    expect(result.correct).toBe(0)
    expect(result.total).toBe(3)
  })

  it('counts only exact correctIndex matches as correct', () => {
    const bank = makeBank(2)
    const result = scoreQuiz(bank, [0, 1])
    expect(result.correct).toBe(1)
    expect(result.results[0].correct).toBe(true)
    expect(result.results[1].correct).toBe(false)
  })
})
