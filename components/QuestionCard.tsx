'use client'
import { Q } from '@/lib/types'
import { lessonTitle } from '@/lib/data'
import { KM } from '@/lib/km'
import { useLang } from '@/lib/lang'
import Hl from './Hl'

const MARKS: Record<string, number> = { tf: 1, fib: 1, mcq: 1, qa: 4, ex: 5 }

interface Props {
  q: Q; index?: number; val: string[]; setVal?: (v: string[]) => void
  revealed: boolean; correct: boolean | null; self?: boolean; onSelf?: (b: boolean) => void; showLesson?: boolean
}

export default function QuestionCard({ q, index, val, setVal, revealed, correct, self, onSelf, showLesson }: Props) {
  const { lang, t } = useLang()
  const km = lang === 'km'
  const tr = km ? KM[q.q] : undefined
  const badge = !km // in Khmer mode keywords stay in English (no Khmer gloss)
  const text = tr?.q ?? q.q
  const options = tr?.options ?? q.options
  const why = tr?.why ?? q.why
  const answer = q.type === 'tf' ? t(q.tf ? 'c.true' : 'c.false') : tr?.a ?? q.a
  const set = (v: string[]) => !revealed && setVal && setVal(v)
  const open = q.type === 'qa' || q.type === 'ex'
  const isCode = q.type === 'ex' && q.kind === 'code'
  const marks = MARKS[q.type]
  const ins = q.type === 'ex' ? q.kind! : q.type

  return (
    <div className="card">
      <div className="qhead">
        {index !== undefined && <span className="tag">Q{index}</span>}
        <span className="tag n">{t('type.' + q.type)}{q.type === 'ex' ? ` · ${t('kind.' + q.kind)}` : ''}</span>
        <span className="tag">{t(marks > 1 ? 'markN' : 'mark1', marks)}</span>
        {showLesson && <span className="tag n">{lessonTitle(q.lesson).split(' (')[0]}</span>}
        {km && !tr && <span className="tag n">{t('c.engonly')}</span>}
      </div>
      <p className="instr">{t('ins.' + ins)}</p>

      {q.type === 'fib' ? (
        <p className="qtext">
          {text.split('___').map((part, i, arr) => (
            <span key={i}>
              <Hl s={part} badge={badge} />
              {i < arr.length - 1 && (
                <input type="text" className="blank" value={val[i] || ''} disabled={revealed || !setVal}
                  onChange={(e) => { const v = [...val]; v[i] = e.target.value; set(v) }} />
              )}
            </span>
          ))}
        </p>
      ) : (
        <p className="qtext"><Hl s={text} badge={badge} /></p>
      )}

      {q.type === 'tf' && (
        <div className="row">
          {['true', 'false'].map((v) => {
            const cls = revealed ? (v === String(q.tf) ? 'ok' : val[0] === v ? 'no' : '') : val[0] === v ? 'sel' : ''
            return <button key={v} className={`opt ${cls}`} style={{ width: 160 }} disabled={revealed || !setVal} onClick={() => set([v])}>{t(v === 'true' ? 'c.true' : 'c.false')}</button>
          })}
        </div>
      )}

      {q.type === 'mcq' && options!.map((o, i) => {
        const cls = revealed ? (i === q.correct ? 'ok' : val[0] === String(i) ? 'no' : '') : val[0] === String(i) ? 'sel' : ''
        return <button key={i} className={`opt ${cls}`} disabled={revealed || !setVal} onClick={() => set([String(i)])}>{String.fromCharCode(65 + i)}. <Hl s={o} badge={false} /></button>
      })}

      {open && (
        <textarea className={isCode ? 'code' : ''} placeholder={t(isCode ? 'c.phC' : 'c.phA')}
          value={val[0] || ''} disabled={revealed || !setVal} onChange={(e) => set([e.target.value])} />
      )}

      {revealed && (
        <div className={`ans ${correct === false || (open && self === false) ? 'bad' : ''}`}>
          <b>{correct === null ? t('c.model') : correct ? t('c.ok') : t('c.no')}</b>
          {q.type === 'ex' && q.kind === 'code' ? <pre>{q.a}</pre> : q.type === 'qa' ? <ul className="lines">{answer.split('\n').map((ln, i) => <li key={i}><Hl s={ln} badge={badge} /></li>)}</ul> : <div className="qtext" style={{ margin: '6px 0 0' }}><Hl s={(q.type === 'fib' || correct === null ? '' : t('c.ans')) + answer} badge={badge} /></div>}
          {why && <div className="why"><Hl s={why} badge={badge} /></div>}
          {open && onSelf && (
            <div className="row" style={{ marginTop: 10 }}>
              <span className="muted">{t('c.mark')}</span>
              <button className={`chip ${self === true ? 'on' : ''}`} onClick={() => onSelf(true)}>{t('c.got')}</button>
              <button className={`chip ${self === false ? 'on' : ''}`} onClick={() => onSelf(false)}>{t('c.missed')}</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
