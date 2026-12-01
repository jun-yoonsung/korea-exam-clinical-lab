import { chemistryQuestions } from './chemistry'
import { hematologyQuestions } from './hematology'
import { microbiologyQuestions } from './microbiology'
import { histologyQuestions } from './histology'
import { physiologyQuestions } from './physiology'
import { publichealthQuestions } from './publichealth'
import { lawQuestions } from './law'
import { practicalQuestions } from './practical'
import { immunologyQuestions } from './immunology'
import { anatomyQuestions } from './anatomy'
import type { Question } from '../../types'

export const ALL_QUESTIONS: Question[] = [
  ...chemistryQuestions,
  ...hematologyQuestions,
  ...microbiologyQuestions,
  ...histologyQuestions,
  ...physiologyQuestions,
  ...publichealthQuestions,
  ...lawQuestions,
  ...practicalQuestions,
  ...immunologyQuestions,
  ...anatomyQuestions,
]
