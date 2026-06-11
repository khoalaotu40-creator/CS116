export interface Question {
  id: number;
  category: string;
  content: string;
  type: 'single' | 'multiple';
  options: string[];
  correctAnswers: number[];
  explanation?: string;
}

export type QuizState = 'intro' | 'playing' | 'results';

export interface UserAnswers {
  [questionId: number]: number[];
}
