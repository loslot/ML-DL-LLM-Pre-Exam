import { Q } from './types'
export const isKm = (s: string) => /[\u1780-\u17FF]/.test(s)
export const norm = (s: string) => s.toLowerCase().replace(/[“”"'`]/g, '').replace(/\s+/g, ' ').trim()
export function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]] }
  return r
}
/** true/false for auto-graded types, null for open answers (self-marked) */
export function grade(q: Q, v: string[] = []): boolean | null {
  if (q.type === 'tf') return v[0] === String(q.tf)
  if (q.type === 'mcq') return v[0] === String(q.correct)
  if (q.type === 'fib') return (q.blanks || []).every((acc, i) => acc.some((x) => norm(x) === norm(v[i] || '')))
  return null
}
export const answered = (q: Q, v: string[] = []) =>
  q.type === 'fib' ? (q.blanks || []).every((_, i) => (v[i] || '').trim()) : !!(v[0] || '').trim()
