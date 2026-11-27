'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export type Lang = 'en' | 'km'
// key: [English, Khmer]. Use {0}, {1} for values.
const D: Record<string, [string, string]> = {
  'brand': ['Exam Review', 'ត្រួតពិនិត្យមុនប្រឡង'], 'nav.test': ['Test', 'ធ្វើតេស្ត'], 'nav.docs': ['Docs', 'មេរៀន'],
  'home.title': ['Monthly exam review', 'ត្រួតពិនិត្យមេរៀនសម្រាប់ប្រឡងប្រចាំខែ'],
  'home.sub': ['{0} practice questions across {1} lessons. Pick a mode.', 'សំណួរហាត់ {0} លើមេរៀន {1}។ សូមជ្រើសរើសរបៀប។'],
  'home.test': ['Test yourself', 'សាកល្បងខ្លួនឯង'], 'home.test.d': ['Mix lessons, choose question types, check answers instantly or at the end.', 'លាយមេរៀន ជ្រើសប្រភេទសំណួរ ហើយពិនិត្យចម្លើយភ្លាមៗ ឬនៅចុងបញ្ចប់។'],
  'home.docs': ['Docs / Tutorials', 'ឯកសារ / មេរៀន'], 'home.docs.d': ['Read every question with its answer and explanation, lesson by lesson.', 'អានសំណួរនីមួយៗជាមួយចម្លើយ និងការពន្យល់ តាមមេរៀន។'],
  'home.lessons': ['Lessons', 'មេរៀន'], 'home.q': ['{0} questions', 'សំណួរ {0}'],
  'test.title': ['Test yourself', 'សាកល្បងខ្លួនឯង'], 'test.sub': ['Build your own practice set.', 'បង្កើតសំណុំសំណួរហាត់ផ្ទាល់ខ្លួន។'],
  'test.lessons': ['Lessons (select several to mix)', 'មេរៀន (ជ្រើសច្រើនដើម្បីលាយ)'], 'test.types': ['Question types', 'ប្រភេទសំណួរ'],
  'test.count': ['Number of questions (available: {0})', 'ចំនួនសំណួរ (មាន៖ {0})'], 'test.order': ['Order', 'លំដាប់'],
  'test.mixed': ['Mixed (random)', 'លាយ (ចៃដន្យ)'], 'test.inorder': ['In lesson order', 'តាមលំដាប់មេរៀន'],
  'test.check': ['Check answers', 'ពិនិត្យចម្លើយ'], 'test.after': ['After each question', 'បន្ទាប់ពីសំណួរនីមួយៗ'], 'test.end': ['At the end', 'នៅចុងបញ្ចប់'],
  'test.start': ['Start test', 'ចាប់ផ្តើមតេស្ត'], 'test.qn': ['Question {0} of {1}', 'សំណួរទី {0} នៃ {1}'], 'test.finishnow': ['Finish now', 'បញ្ចប់ឥឡូវ'],
  'test.back': ['← Back', '← ត្រឡប់ក្រោយ'], 'test.checkbtn': ['Check answer', 'ពិនិត្យចម្លើយ'], 'test.next': ['Next →', 'បន្ទាប់ →'], 'test.finish': ['Finish', 'បញ្ចប់'],
  'res.title': ['Results', 'លទ្ធផល'], 'res.note': ['Q&A and exercises count only if you mark “I got it”.', 'សំណួរ Q&A និងលំហាត់រាប់ពិន្ទុតែពេលអ្នកចុច «ខ្ញុំធ្វើបាន»។'],
  'res.retry': ['Retry (new mix)', 'ព្យាយាមម្តងទៀត (លាយថ្មី)'], 'res.change': ['Change settings', 'ប្តូរការកំណត់'], 'res.review': ['Review', 'ត្រួតពិនិត្យឡើងវិញ'],
  'docs.title': ['Docs / Tutorials', 'ឯកសារ / មេរៀន'], 'docs.sub': ['Questions and answers together. Use it to study before testing.', 'សំណួរ និងចម្លើយរួមគ្នា។ ប្រើសម្រាប់សិក្សាមុនធ្វើតេស្ត។'],
  'docs.all': ['All', 'ទាំងអស់'], 'docs.search': ['Search', 'ស្វែងរក'], 'docs.ph': ['Search keywords…', 'ស្វែងរកពាក្យគន្លឹះ…'], 'docs.count': ['{0} question(s)', 'សំណួរ {0}'],
  'type.tf': ['True / False', 'ពិត / ខុស'], 'type.fib': ['Fill in the blank', 'បំពេញចន្លោះទទេ'], 'type.mcq': ['Multiple choice', 'ជ្រើសរើសចម្លើយ'], 'type.qa': ['Q & A', 'សំណួរ និងចម្លើយ'], 'type.ex': ['Exercise (calc / code)', 'លំហាត់ (គណនា / កូដ)'],
  'kind.calc': ['calc', 'គណនា'], 'kind.code': ['code', 'កូដ'],
  'ins.tf': ['State whether each statement is True or False.', 'សូមកំណត់ថាសេចក្តីថ្លែងនេះ ពិត ឬ ខុស។'], 'ins.fib': ['Fill in the blank.', 'សូមបំពេញចន្លោះទទេ។'],
  'ins.mcq': ['Choose the correct answer.', 'សូមជ្រើសរើសចម្លើយត្រឹមត្រូវ។'], 'ins.qa': ['Answer the following question.', 'សូមឆ្លើយសំណួរខាងក្រោម។'],
  'ins.calc': ['Show your working and calculate.', 'សូមគណនា និងបង្ហាញជំហានដោះស្រាយ។'], 'ins.code': ['Write the code.', 'សូមសរសេរកូដ។'],
  'mark1': ['{0} mark', '{0} ពិន្ទុ'], 'markN': ['{0} marks', '{0} ពិន្ទុ'],
  'c.ok': ['✓ Correct', '✓ ត្រឹមត្រូវ'], 'c.no': ['✗ Not quite', '✗ មិនទាន់ត្រឹមត្រូវ'], 'c.model': ['Model answer', 'ចម្លើយគំរូ'], 'c.ans': ['Answer: ', 'ចម្លើយ៖ '],
  'c.mark': ['Mark yourself:', 'វាយតម្លៃខ្លួនឯង៖'], 'c.got': ['I got it', 'ខ្ញុំធ្វើបាន'], 'c.missed': ['Missed', 'ខ្ញុំខុស'],
  'c.true': ['True', 'ពិត'], 'c.false': ['False', 'ខុស'], 'c.phA': ['Write your answer…', 'សរសេរចម្លើយរបស់អ្នក…'], 'c.phC': ['Write your code…', 'សរសេរកូដរបស់អ្នក…'],
  'c.engonly': ['English only', 'មានតែភាសាអង់គ្លេស'],
}

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: string, ...v: (string | number)[]) => string }
const C = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: (k) => k })
export const useLang = () => useContext(C)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>('en')
  useEffect(() => { try { const s = localStorage.getItem('lang'); if (s === 'km' || s === 'en') setL(s) } catch {} }, [])
  useEffect(() => { document.documentElement.lang = lang; document.body.classList.toggle('lang-km', lang === 'km') }, [lang])
  const setLang = (l: Lang) => { setL(l); try { localStorage.setItem('lang', l) } catch {} }
  const t = (k: string, ...v: (string | number)[]) => {
    const e = D[k]; if (!e) return k
    return v.reduce<string>((s, x, i) => s.replace(`{${i}}`, String(x)), e[lang === 'km' ? 1 : 0])
  }
  return <C.Provider value={{ lang, setLang, t }}>{children}</C.Provider>
}
