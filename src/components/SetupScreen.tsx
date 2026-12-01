import { useState } from 'react'
import type { Subject, SubjectId } from '../types'
import { SUBJECT_COLOR_VAR } from '../data/subjectColors'

const COUNT_OPTIONS = [10, 20, 50] as const

interface SetupScreenProps {
  subjects: Subject[]
  onStart: (subjectIds: SubjectId[] | 'all', count: number) => void
}

export function SetupScreen({ subjects, onStart }: SetupScreenProps) {
  const [selected, setSelected] = useState<Set<SubjectId>>(new Set(subjects.map((s) => s.id)))
  const [count, setCount] = useState<number | 'all'>(20)

  const allSelected = selected.size === subjects.length

  function toggle(id: SubjectId) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function handleStart() {
    if (selected.size === 0) return
    const subjectIds: SubjectId[] | 'all' = allSelected ? 'all' : Array.from(selected)
    onStart(subjectIds, count === 'all' ? Number.MAX_SAFE_INTEGER : count)
  }

  return (
    <div className="screen setup-screen">
      <div className="title-group">
        <span className="kicker">국가고시 대비</span>
        <h1 className="screen-title">임상병리사 모의시험</h1>
      </div>

      <section className="form-section">
        <div className="form-section-head">
          <h2>검사 항목 선택</h2>
          <button
            type="button"
            className="link-button"
            onClick={() => setSelected(new Set(allSelected ? [] : subjects.map((s) => s.id)))}
          >
            {allSelected ? '전체 해제' : '전체 선택'}
          </button>
        </div>
        <ul className="subject-list">
          {subjects.map((subject) => (
            <li key={subject.id}>
              <label className="subject-row">
                <input
                  type="checkbox"
                  checked={selected.has(subject.id)}
                  onChange={() => toggle(subject.id)}
                />
                <span
                  className="subject-swatch"
                  style={{ background: SUBJECT_COLOR_VAR[subject.id] }}
                  aria-hidden="true"
                />
                <span className="subject-name">{subject.name}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="form-section">
        <h2>문항 수</h2>
        <div className="count-options" role="radiogroup" aria-label="문항 수">
          {COUNT_OPTIONS.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={count === n}
              className={count === n ? 'count-chip count-chip-active' : 'count-chip'}
              onClick={() => setCount(n)}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            role="radio"
            aria-checked={count === 'all'}
            className={count === 'all' ? 'count-chip count-chip-active' : 'count-chip'}
            onClick={() => setCount('all')}
          >
            전체
          </button>
        </div>
      </section>

      <button type="button" className="primary-button" onClick={handleStart} disabled={selected.size === 0}>
        시험 시작
      </button>
      {selected.size === 0 && <p className="hint-error">검사 항목을 한 개 이상 선택하세요.</p>}
    </div>
  )
}
