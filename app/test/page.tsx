'use client'
import { useState } from 'react'
import { LESSONS, QUESTIONS } from '@/lib/data'
import { Q, QType, TYPE_LABEL } from '@/lib/types'
import { answered, grade, shuffle } from '@/lib/util'
import { useLang } from '@/lib/lang'
import QuestionCard from '@/components/QuestionCard'

type Phase = 'setup' | 'run' | 'done'
const toggle = <T,>(a: T[], x: T) => (a.includes(x) ? a.filter((y) => y !== x) : [...a, x])

export default function Test() {
  const { t } = useLang()
  const [phase, setPhase] = useState<Phase>('setup')
  const [lessons, setLessons] = useState<string[]>(LESSONS.map((l) => l.id))
  const [types, setTypes] = useState<QType[]>(Object.keys(TYPE_LABEL) as QType[])
  const [count, setCount] = useState(20)
  const [mix, setMix] = useState(true)
  const [instant, setInstant] = useState(true)
  const [items, setItems] = useState<Q[]>([])
  const [i, setI] = useState(0)
  const [vals, setVals] = useState<Record<string, string[]>>({})
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [self, setSelf] = useState<Record<string, boolean>>({})

  const pool = QUESTIONS.filter((q) => lessons.includes(q.lesson) && types.includes(q.type))
  const order = (id: string) => LESSONS.findIndex((l) => l.id === id)

  const start = () => {
    let s = shuffle(pool).slice(0, Math.max(1, count))
    if (!mix) s = s.sort((a, b) => order(a.lesson) - order(b.lesson) || QUESTIONS.indexOf(a) - QUESTIONS.indexOf(b))
    setItems(s); setI(0); setVals({}); setChecked({}); setSelf({}); setPhase('run')
    window.scrollTo(0, 0)
  }

  const result = (q: Q) => grade(q, vals[q.id])
  const score = items.filter((q) => (result(q) !== null ? result(q) : self[q.id])).length

  if (phase === 'setup')
    return (
      <>
        <h1>{t('test.title')}</h1>
        <p className="sub">{t('test.sub')}</p>
        <div className="card">
          <span className="label" style={{ marginTop: 0 }}>{t('test.lessons')}</span>
          <div className="chips">
            {LESSONS.map((l) => <button key={l.id} className={`chip ${lessons.includes(l.id) ? 'on' : ''}`} onClick={() => setLessons(toggle(lessons, l.id))}>{l.title.split(' (')[0]}</button>)}
          </div>
          <span className="label">{t('test.types')}</span>
          <div className="chips">
            {(Object.keys(TYPE_LABEL) as QType[]).map((ty) => <button key={ty} className={`chip ${types.includes(ty) ? 'on' : ''}`} onClick={() => setTypes(toggle(types, ty))}>{t('type.' + ty)}</button>)}
          </div>
          <span className="label">{t('test.count', pool.length)}</span>
          <input type="number" min={1} max={Math.max(1, pool.length)} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} />
          <span className="label">{t('test.order')}</span>
          <div className="chips">
            <button className={`chip ${mix ? 'on' : ''}`} onClick={() => setMix(true)}>{t('test.mixed')}</button>
            <button className={`chip ${!mix ? 'on' : ''}`} onClick={() => setMix(false)}>{t('test.inorder')}</button>
          </div>
          <span className="label">{t('test.check')}</span>
          <div className="chips">
            <button className={`chip ${instant ? 'on' : ''}`} onClick={() => setInstant(true)}>{t('test.after')}</button>
            <button className={`chip ${!instant ? 'on' : ''}`} onClick={() => setInstant(false)}>{t('test.end')}</button>
          </div>
          <p style={{ marginTop: 24 }}><button className="btn" disabled={!pool.length} onClick={start}>{t('test.start')}</button></p>
        </div>
      </>
    )

  if (phase === 'done')
    return (
      <>
        <h1>{t('res.title')}</h1>
        <div className="card">
          <p className="score">{score} / {items.length}</p>
          <p className="muted">{t('res.note')}</p>
          <div className="row"><button className="btn" onClick={start}>{t('res.retry')}</button><button className="btn ghost" onClick={() => setPhase('setup')}>{t('res.change')}</button></div>
        </div>
        <h2>{t('res.review')}</h2>
        {items.map((q, k) => (
          <QuestionCard key={q.id} q={q} index={k + 1} val={vals[q.id] || []} revealed correct={result(q)} self={self[q.id]}
            onSelf={(b) => setSelf({ ...self, [q.id]: b })} showLesson />
        ))}
      </>
    )

  const q = items[i]
  const open = result(q) === null
  const revealed = instant ? !!checked[q.id] : false
  const last = i === items.length - 1
  return (
    <>
      <div className="row"><b>{t('test.qn', i + 1, items.length)}</b><span className="sp" /><button className="btn ghost" onClick={() => setPhase('done')}>{t('test.finishnow')}</button></div>
      <div className="bar-prog"><i style={{ width: `${((i + 1) / items.length) * 100}%` }} /></div>
      <QuestionCard q={q} val={vals[q.id] || []} setVal={(v) => setVals({ ...vals, [q.id]: v })} revealed={revealed}
        correct={result(q)} self={self[q.id]} onSelf={(b) => setSelf({ ...self, [q.id]: b })} showLesson />
      <div className="row">
        <button className="btn ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{t('test.back')}</button>
        <span className="sp" />
        {instant && !revealed && <button className="btn" disabled={!answered(q, vals[q.id]) && !open} onClick={() => setChecked({ ...checked, [q.id]: true })}>{t('test.checkbtn')}</button>}
        {(!instant || revealed) && <button className="btn" onClick={() => (last ? setPhase('done') : setI(i + 1))}>{last ? t('test.finish') : t('test.next')}</button>}
      </div>
    </>
  )
}
