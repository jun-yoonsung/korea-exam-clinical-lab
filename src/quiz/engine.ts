import type { Question, SubjectId } from '../types'

export interface PickQuizOptions {
  subjectIds: SubjectId[] | 'all'
  count: number
}

export interface ScoredQuestion {
  question: Question
  given: number | null
  correct: boolean
}

export interface ScoreResult {
  correct: number
  total: number
  results: ScoredQuestion[]
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function pickQuiz(bank: Question[], opts: PickQuizOptions): Question[] {
  const pool =
    opts.subjectIds === 'all'
      ? bank
      : bank.filter((q) => opts.subjectIds.includes(q.subjectId))

  return shuffle(pool).slice(0, Math.max(0, Math.min(opts.count, pool.length)))
}

export function scoreQuiz(questions: Question[], answers: (number | null)[]): ScoreResult {
  const results: ScoredQuestion[] = questions.map((question, i) => {
    const given = answers[i] ?? null
    return { question, given, correct: given === question.correctIndex }
  })

  return {
    correct: results.filter((r) => r.correct).length,
    total: questions.length,
    results,
  }
}
