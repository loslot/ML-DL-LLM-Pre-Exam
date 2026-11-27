import { Q, QType } from './types'
let n = 0
export const mk = (lesson: string) => {
  const add = (o: Partial<Q> & { type: QType; q: string; a: string }) => ({ id: `${lesson}-${++n}`, lesson, ...o }) as Q
  return {
    tf: (q: string, t: boolean, why = '') => add({ type: 'tf', q, tf: t, a: t ? 'True' : 'False', why }),
    mcq: (q: string, options: string[], c: number, why = '') => add({ type: 'mcq', q, options, correct: c, a: options[c], why }),
    fib: (q: string, blanks: string[][], why = '') => add({ type: 'fib', q, blanks, a: blanks.map((b) => b[0]).join('  /  '), why }),
    qa: (q: string, a: string, why = '') => add({ type: 'qa', q, a, why }),
    ex: (q: string, a: string, kind: 'calc' | 'code' = 'calc', why = '') => add({ type: 'ex', q, a, kind, why }),
  }
}
