export type SubjectId =
  | 'chemistry'
  | 'hematology'
  | 'microbiology'
  | 'histology'
  | 'physiology'
  | 'publichealth'
  | 'law'
  | 'practical'
  | 'immunology'
  | 'anatomy'

export interface Subject {
  id: SubjectId
  name: string
}

export type VisualKind =
  | 'ecg-strip'
  | 'gram-stain-field'
  | 'colony-plate'
  | 'blood-smear-cell'
  | 'urine-dipstick'
  | 'pipette-diagram'
  | 'histo-stain-swatch'
  | 'microscope-parts'

export interface QuestionVisual {
  kind: VisualKind
  variant: string
  caption?: string
}

export interface Question {
  id: string
  subjectId: SubjectId
  stem: string
  choices: [string, string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3 | 4
  explanation: string
  visual?: QuestionVisual
}
