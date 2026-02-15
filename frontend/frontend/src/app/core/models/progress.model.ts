export interface Progress {
  id: number;
  userId: number;
  lessonId: number;
  status: string;
  attemptCount: number;
  correctAnswers: number;
  totalQuestions: number;
  xpEarned: number;
  completionPercentage: number;
  startedAt?: string;
  completedAt?: string;
}

export interface ProgressUpdate {
  userId: number;
  lessonId: number;
  correctAnswers: number;
}
