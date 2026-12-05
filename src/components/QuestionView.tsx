import { useState } from 'react'
import type { Question } from '../content/types'

/** Renders one MTF or SBA question; calls onAnswered(score 0..1) once after checking. */
export default function QuestionView({ q, onAnswered }: { q: Question; onAnswered: (score: number) => void }) {
  const [mtf, setMtf] = useState<(boolean | null)[]>(() => (q.type === 'mtf' ? q.items.map(() => null) : []))
  const [sba, setSba] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)

  const complete = q.type === 'mtf' ? mtf.every((v) => v !== null) : sba !== null

  function check() {
    setChecked(true)
    if (q.type === 'mtf') onAnswered(q.items.filter((it, i) => mtf[i] === it.correct).length / q.items.length)
    else onAnswered(sba === q.answer ? 1 : 0)
  }

  return (
    <div className="question">
      <p className="q-type">{q.type === 'mtf' ? 'Multiple True/False: jede Aussage einzeln bewerten' : 'Single Best Answer: genau eine beste Antwort'}</p>
      <p className="q-stem">{q.stem}</p>

      {q.type === 'mtf' ? (
        <ol className="mtf" type="a">
          {q.items.map((it, i) => {
            const right = checked && mtf[i] === it.correct
            return (
              <li key={i} className={checked ? (right ? 'ok' : 'wrong') : ''}>
                <div className="mtf-row">
                  <span className="mtf-text">{it.text}</span>
                  <div className="tf" role="group" aria-label={`Aussage ${i + 1}`}>
                    {[true, false].map((v) => (
                      <button
                        key={String(v)}
                        disabled={checked}
                        aria-pressed={mtf[i] === v}
                        className={`tf-btn ${mtf[i] === v ? 'on' : ''} ${checked && it.correct === v ? 'solution' : ''}`}
                        onClick={() => setMtf((m) => m.map((x, j) => (j === i ? v : x)))}
                      >
                        {v ? 'W' : 'F'}
                      </button>
                    ))}
                  </div>
                </div>
                {checked && (
                  <p className="explain">
                    <strong>{it.correct ? 'Wahr.' : 'Falsch.'}</strong> {it.explanation}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <ol className="sba" type="A">
          {q.options.map((o, i) => (
            <li key={i}>
              <button
                disabled={checked}
                aria-pressed={sba === i}
                className={`sba-btn ${sba === i ? 'on' : ''} ${checked && i === q.answer ? 'solution' : ''} ${checked && sba === i && i !== q.answer ? 'wrong' : ''}`}
                onClick={() => setSba(i)}
              >
                {o}
              </button>
            </li>
          ))}
        </ol>
      )}

      {checked && q.type === 'sba' && (
        <p className="explain">
          <strong>{sba === q.answer ? 'Richtig.' : `Falsch, richtig ist ${String.fromCharCode(65 + q.answer)}.`}</strong> {q.explanation}
        </p>
      )}

      {!checked && (
        <button className="btn" disabled={!complete} onClick={check}>
          Auswerten
        </button>
      )}
    </div>
  )
}
