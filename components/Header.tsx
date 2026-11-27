'use client'
import Link from 'next/link'
import { useLang } from '@/lib/lang'

export default function Header() {
  const { lang, setLang, t } = useLang()
  return (
    <header className="top">
      <div className="wrap bar">
        <Link href="/" className="brand">{t('brand')}</Link>
        <nav>
          <Link href="/test/">{t('nav.test')}</Link>
          <Link href="/docs/">{t('nav.docs')}</Link>
          <span className="lang" role="group" aria-label="Language">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'km' ? 'on' : ''} onClick={() => setLang('km')}>ខ្មែរ</button>
          </span>
        </nav>
      </div>
    </header>
  )
}
