export interface Exercise {
  id: number;
  lessonId: number;
  title: string;
  description: string;
  orderIndex: number;
  type: ExerciseType;
  question: string;
  starterCode?: string;
  solution: string;
  testCases?: string;
  hint?: string;
  points: number;
}

export enum ExerciseType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  CODE_COMPLETION = 'CODE_COMPLETION',
  CODE_FROM_SCRATCH = 'CODE_FROM_SCRATCH',
  BUG_FIX = 'BUG_FIX',
  DRAG_AND_DROP = 'DRAG_AND_DROP',
  TRUE_FALSE = 'TRUE_FALSE'
}

export interface ExerciseAnswer {
  exerciseId: number;
  answer: string;
  code?: string;
  isCorrect?: boolean;
}
