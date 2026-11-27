'use client'
import Link from 'next/link'
import { LESSONS, QUESTIONS } from '@/lib/data'
import { useLang } from '@/lib/lang'

export default function Home() {
  const { t } = useLang()
  return (
    <>
      <h1>{t('home.title')}</h1>
      <p className="sub">{t('home.sub', QUESTIONS.length, LESSONS.length)}</p>
      <div className="grid2">
        <Link href="/test/" className="big"><h2>{t('home.test')}</h2><p>{t('home.test.d')}</p></Link>
        <Link href="/docs/" className="big"><h2>{t('home.docs')}</h2><p>{t('home.docs.d')}</p></Link>
      </div>
      <h2>{t('home.lessons')}</h2>
      {LESSONS.map((l) => (
        <div className="card row" key={l.id}>
          <span>{l.title}</span><span className="sp" />
          <span className="tag">{t('home.q', QUESTIONS.filter((q) => q.lesson === l.id).length)}</span>
        </div>
      ))}
    </>
  )
}
