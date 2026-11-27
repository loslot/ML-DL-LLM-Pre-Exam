// Khmer versions of questions. KEY = the exact English question text.
// Keep technical keywords in English (do not translate them). Fields are optional;
// Q&A answers must be 3-5 lines (separate lines with \n). Anything missing falls back to English. Fill-in-the-blank must keep the same number of ___ .
export interface KmQ { q?: string; a?: string; why?: string; options?: string[] }
export const KM: Record<string, KmQ> = {
  'A single layer of neurons (no hidden layer) can learn the XOR function.': {
    q: 'បណ្តាញមួយស្រទាប់នៃ neuron (គ្មាន hidden layer) អាចរៀនអនុគមន៍ XOR បាន។',
    why: 'គ្មានបន្ទាត់ត្រង់តែមួយអាចញែក XOR បានទេ។ ត្រូវការ hidden layer។' },
  'Without an activation function, two stacked layers still behave like one straight line.': {
    q: 'បើគ្មាន activation function ទេ ស្រទាប់ពីរដែលតម្រៀបគ្នានៅតែដើរដូចបន្ទាត់ត្រង់មួយ។' },
  'Sigmoid outputs values between -1 and 1.': {
    q: 'Sigmoid បញ្ចេញតម្លៃនៅចន្លោះ -1 ដល់ 1។', why: 'Sigmoid ឱ្យតម្លៃពី 0 ដល់ 1។ ចំណែក Tanh ឱ្យតម្លៃពី -1 ដល់ 1។' },
  'Which activation is used at the output of a yes/no network?': {
    q: 'តើ activation មួយណាត្រូវបានប្រើនៅ output នៃបណ្តាញចម្លើយ បាទ/ចាស ឬ ទេ?',
    why: 'Sigmoid បង្ហាប់ output ឱ្យនៅចន្លោះ 0..1 ដែលជា probability។' },
  'A 2 -> 4 -> 1 network has how many learnable parameters?': {
    q: 'បណ្តាញ 2 -> 4 -> 1 មាន parameter ដែលអាចរៀនបានចំនួនប៉ុន្មាន?',
    why: 'Hidden: 2x4+4 = 12។ Output: 4x1+1 = 5។ សរុប 17។' },
  'Weight update rule: new w = old w - ___ x gradient.': {
    q: 'ច្បាប់ធ្វើបច្ចុប្បន្នភាព weight៖ new w = old w - ___ x gradient។' },
  'Explain the difference between a parameter and a hyperparameter.': {
    q: 'ចូរពន្យល់ពីភាពខុសគ្នារវាង parameter និង hyperparameter។',
    a: 'Parameter (weight និង bias) ជាតម្លៃដែលបណ្តាញរៀនដោយខ្លួនឯងពេលហ្វឹកហាត់។\nHyperparameter ជាការកំណត់ដែលយើងជ្រើសរើសមុនចាប់ផ្តើមហ្វឹកហាត់។\nឧទាហរណ៍៖ learning rate, ទំហំ hidden layer, ចំនួន epoch, batch size។\nParameter ត្រូវបានធ្វើបច្ចុប្បន្នភាពដោយ gradient descent។' },
  'With x=[2,3,4], w2=0.2, w3=0.8, b=1, what w1 makes z exactly 6.8?': {
    q: 'ដោយ x=[2,3,4], w2=0.2, w3=0.8, b=1 តើ w1 ស្មើប៉ុន្មានទើបធ្វើឱ្យ z ស្មើ 6.8 ពិតប្រាកដ?' },
}
