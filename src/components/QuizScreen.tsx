import { useEffect, useRef, useState } from 'react'
import type { Question } from '../types'
import { SUBJECTS } from '../data/subjects'
import { SUBJECT_COLOR_VAR } from '../data/subjectColors'
import { QuestionVisual } from './QuestionVisual'

interface QuizScreenProps {
  questions: Question[]
  onFinish: (answers: (number | null)[]) => void
}

const CHOICE_LABELS = ['A', 'B', 'C', 'D', 'E']

export function QuizScreen({ questions, onFinish }: QuizScreenProps) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null))
  const [revealed, setRevealed] = useState(false)
  const nextButtonRef = useRef<HTMLButtonElement>(null)

  const question = questions[index]
  const subjectName = SUBJECTS.find((s) => s.id === question.subjectId)?.name ?? question.subjectId
  const given = answers[index]

  useEffect(() => {
    if (revealed) nextButtonRef.current?.focus()
  }, [revealed, index])

  function selectChoice(choiceIndex: number) {
    if (revealed) return
    const next = [...answers]
    next[index] = choiceIndex
    setAnswers(next)
    setRevealed(true)
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setRevealed(answers[index + 1] !== null)
    } else {
      onFinish(answers)
    }
  }

  return (
    <div className="screen quiz-screen">
      <div className="quiz-progress-row">
        <span className="quiz-progress-label">
          문항 <span className="mono">{index + 1}</span> / <span className="mono">{questions.length}</span>
        </span>
        <span className="subject-tag" style={{ color: SUBJECT_COLOR_VAR[question.subjectId] }}>
          {subjectName}
        </span>
      </div>
      <div className="quiz-progress-track">
        <div
          className="quiz-progress-fill"
          style={{ width: `${((index + (revealed ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <p className="question-stem">{question.stem}</p>

      {question.visual && <QuestionVisual visual={question.visual} />}

      <ul className="choice-list">
        {question.choices.map((choice, i) => {
          const isGiven = given === i
          const isCorrectChoice = i === question.correctIndex
          let state = ''
          if (revealed) {
            if (isCorrectChoice) state = 'choice-correct'
            else if (isGiven) state = 'choice-incorrect'
          }
          return (
            <li key={i}>
              <button
                type="button"
                className={`choice-button ${state}`}
                onClick={() => selectChoice(i)}
                disabled={revealed}
              >
                <span className="choice-label">{CHOICE_LABELS[i]}</span>
                <span>{choice}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {revealed && (
        <div className="explanation-box" role="status" aria-live="polite">
          <p className="explanation-title">
            {given === question.correctIndex ? '정답입니다' : '오답입니다'}
          </p>
          <p>{question.explanation}</p>
        </div>
      )}

      <button type="button" ref={nextButtonRef} className="primary-button" onClick={next} disabled={!revealed}>
        {index + 1 < questions.length ? '다음 문항' : '결과 보기'}
      </button>
    </div>
  )
}
