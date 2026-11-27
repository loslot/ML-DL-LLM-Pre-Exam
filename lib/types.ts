export type QType = 'tf' | 'fib' | 'mcq' | 'qa' | 'ex'
export const TYPE_LABEL: Record<QType, string> = {
  tf: 'True / False', fib: 'Fill in the blank', mcq: 'Multiple choice', qa: 'Q & A', ex: 'Exercise (calc / code)',
}
export interface Q {
  id: string; lesson: string; type: QType; q: string; a: string; why?: string
  options?: string[]; correct?: number; tf?: boolean; blanks?: string[][]; kind?: 'calc' | 'code'
}
export interface Lesson { id: string; title: string; kh: string }
