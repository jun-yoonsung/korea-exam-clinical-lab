import { useState } from 'react'
import type { Question, SubjectId } from './types'
import { SUBJECTS } from './data/subjects'
import { ALL_QUESTIONS } from './data/questions'
import { pickQuiz } from './quiz/engine'
import { SetupScreen } from './components/SetupScreen'
import { QuizScreen } from './components/QuizScreen'
import { ResultScreen } from './components/ResultScreen'

type Stage =
  | { name: 'setup' }
  | { name: 'quiz'; questions: Question[] }
  | { name: 'result'; questions: Question[]; answers: (number | null)[] }

function App() {
  const [stage, setStage] = useState<Stage>({ name: 'setup' })

  function handleStart(subjectIds: SubjectId[] | 'all', count: number) {
    const questions = pickQuiz(ALL_QUESTIONS, { subjectIds, count })
    setStage({ name: 'quiz', questions })
  }

  function handleFinish(answers: (number | null)[]) {
    if (stage.name !== 'quiz') return
    setStage({ name: 'result', questions: stage.questions, answers })
  }

  function handleRestart() {
    setStage({ name: 'setup' })
  }

  return (
    <main className="app-shell">
      {stage.name === 'setup' && <SetupScreen subjects={SUBJECTS} onStart={handleStart} />}
      {stage.name === 'quiz' && <QuizScreen questions={stage.questions} onFinish={handleFinish} />}
      {stage.name === 'result' && (
        <ResultScreen questions={stage.questions} answers={stage.answers} onRestart={handleRestart} />
      )}
    </main>
  )
}

export default App
