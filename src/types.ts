export type SubjectId =
  | 'chemistry'
  | 'hematology'
  | 'microbiology'
  | 'histology'
  | 'physiology'
  | 'publichealth'
  | 'law'
  | 'practical'

export interface Subject {
  id: SubjectId
  name: string
}

export interface Question {
  id: string
  subjectId: SubjectId
  stem: string
  choices: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
  explanation: string
}
