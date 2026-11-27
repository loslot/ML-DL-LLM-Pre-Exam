import { Fragment } from 'react'
import { GLOSSARY } from '@/lib/glossary'
import { isKm } from '@/lib/util'

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const SORTED = [...GLOSSARY].sort((a, b) => b[0].length - a[0].length)
const MAP = new Map(SORTED.map(([e, k]) => [e, k]))
const RX = new RegExp('(?<![A-Za-z0-9])(' + SORTED.map(([e]) => esc(e).replace(/ /g, '[\\s-]')).join('|') + ')(?:s|es)?(?![A-Za-z0-9])', 'gi')
const key = (m: string) => m.toLowerCase().replace(/(?:es|s)$/, (x) => (MAP.has(m.toLowerCase()) ? x : '')).replace(/\s+/g, ' ')
const lookup = (m: string) => {
  const l = m.toLowerCase().replace(/\s+/g, ' ')
  if (MAP.has(l)) return [l, MAP.get(l)!] as const
  for (const cut of ['s', 'es']) if (l.endsWith(cut) && MAP.has(l.slice(0, -cut.length))) return [l.slice(0, -cut.length), MAP.get(l.slice(0, -cut.length))!] as const
  const sp = l.replace(/-/g, ' ')
  return MAP.has(sp) ? ([sp, MAP.get(sp)!] as const) : null
}

/** Highlights glossary keywords; shows the Khmer term after the first occurrence of each one. */
export default function Hl({ s, badge = true }: { s: string; badge?: boolean }) {
  const seen = new Set<string>()
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of s.matchAll(RX)) {
    const i = m.index ?? 0
    if (i > last) out.push(s.slice(last, i))
    const hit = lookup(m[0])
    if (hit) {
      const first = !seen.has(hit[0]); seen.add(hit[0])
      out.push(<mark className="kw" key={i} title={hit[1]}>{m[0]}{badge && first && <span className="km kh">({hit[1]})</span>}</mark>)
    } else out.push(m[0])
    last = i + m[0].length
  }
  out.push(s.slice(last))
  return <span className={isKm(s) ? 'km' : ''}>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</span>
}
