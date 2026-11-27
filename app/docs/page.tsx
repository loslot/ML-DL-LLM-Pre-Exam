'use client'
import { useMemo, useState } from 'react'
import { LESSONS, QUESTIONS } from '@/lib/data'
import { QType, TYPE_LABEL } from '@/lib/types'
import { useLang } from '@/lib/lang'
import QuestionCard from '@/components/QuestionCard'

export default function Docs() {
  const { t } = useLang()
  const [lesson, setLesson] = useState(LESSONS[0].id)
  const [type, setType] = useState<QType | 'all'>('all')
  const [search, setSearch] = useState('')
  const list = useMemo(() => QUESTIONS.filter((q) =>
    q.lesson === lesson && (type === 'all' || q.type === type) &&
    (!search || (q.q + q.a + (q.why || '')).toLowerCase().includes(search.toLowerCase()))), [lesson, type, search])

  return (
    <>
      <h1>{t('docs.title')}</h1>
      <p className="sub">{t('docs.sub')}</p>
      <div className="chips">
        {LESSONS.map((l) => <button key={l.id} className={`chip ${lesson === l.id ? 'on' : ''}`} onClick={() => setLesson(l.id)}>{l.title.split(' (')[0]}</button>)}
      </div>
      <span className="label">{t('test.types')}</span>
      <div className="chips">
        <button className={`chip ${type === 'all' ? 'on' : ''}`} onClick={() => setType('all')}>{t('docs.all')}</button>
        {(Object.keys(TYPE_LABEL) as QType[]).map((ty) => <button key={ty} className={`chip ${type === ty ? 'on' : ''}`} onClick={() => setType(ty)}>{t('type.' + ty)}</button>)}
      </div>
      <span className="label">{t('docs.search')}</span>
      <input type="text" placeholder={t('docs.ph')} value={search} onChange={(e) => setSearch(e.target.value)} />
      <p className="muted">{t('docs.count', list.length)}</p>
      {list.map((q, i) => <QuestionCard key={q.id} q={q} index={i + 1} val={[]} revealed correct={null} />)}
    </>
  )
}
