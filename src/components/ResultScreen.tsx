import type { Question } from '../types'
import { SUBJECTS } from '../data/subjects'
import { SUBJECT_COLOR_VAR } from '../data/subjectColors'
import { scoreQuiz } from '../quiz/engine'

const CHOICE_LABELS = ['A', 'B', 'C', 'D', 'E']

interface ResultScreenProps {
  questions: Question[]
  answers: (number | null)[]
  onRestart: () => void
}

export function ResultScreen({ questions, answers, onRestart }: ResultScreenProps) {
  const { correct, total, results } = scoreQuiz(questions, answers)
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100)
  const missed = results.filter((r) => !r.correct)

  const bySubject = SUBJECTS.map((subject) => {
    const subjectResults = results.filter((r) => r.question.subjectId === subject.id)
    return { subject, correct: subjectResults.filter((r) => r.correct).length, total: subjectResults.length }
  }).filter((row) => row.total > 0)

  return (
    <div className="screen result-screen">
      <h1 className="screen-title">검사 결과 보고서</h1>
      <div className="score-block">
        <span className="score-number mono">
          {correct} / {total}
        </span>
        <span className="score-percent mono">{percent}%</span>
      </div>

      <section className="form-section">
        <h2>과목별 정답률</h2>
        <ul className="subject-score-list">
          {bySubject.map(({ subject, correct: c, total: t }) => (
            <li key={subject.id} className="subject-score-row">
              <span className="subject-score-name">{subject.name}</span>
              <div className="subject-score-track">
                <div
                  className="subject-score-fill"
                  style={{ width: `${(c / t) * 100}%`, background: SUBJECT_COLOR_VAR[subject.id] }}
                />
              </div>
              <span className="mono subject-score-fraction">
                {c}/{t}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {missed.length > 0 && (
        <section className="form-section">
          <h2>오답 문항 리뷰</h2>
          <ul className="review-list">
            {missed.map(({ question, given }) => (
              <li key={question.id} className="review-item">
                <p className="review-stem">{question.stem}</p>
                <p className="review-line">
                  내가 고른 답:{' '}
                  <span className="choice-incorrect-text">
                    {given === null ? '무응답' : `${CHOICE_LABELS[given]}. ${question.choices[given]}`}
                  </span>
                </p>
                <p className="review-line">
                  정답:{' '}
                  <span className="choice-correct-text">
                    {CHOICE_LABELS[question.correctIndex]}. {question.choices[question.correctIndex]}
                  </span>
                </p>
                <p className="review-explanation">{question.explanation}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <button type="button" className="primary-button" onClick={onRestart}>
        다시 풀기
      </button>
    </div>
  )
}
