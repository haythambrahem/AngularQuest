export interface Lesson {
  id: number;
  title: string;
  description: string;
  orderIndex: number;
  difficulty: Difficulty;
  category: Category;
  xpReward: number;
  estimatedMinutes: number;
  isPublished: boolean;
  theory?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  createdAt: string;
  exerciseCount: number;
  userStatus: LessonStatus;
}

export enum Difficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
  EXPERT = 'EXPERT'
}

export enum Category {
  BASICS = 'BASICS',
  COMPONENTS = 'COMPONENTS',
  DIRECTIVES = 'DIRECTIVES',
  SERVICES = 'SERVICES',
  ROUTING = 'ROUTING',
  FORMS = 'FORMS',
  HTTP = 'HTTP',
  STATE_MANAGEMENT = 'STATE_MANAGEMENT',
  TESTING = 'TESTING',
  PERFORMANCE = 'PERFORMANCE',
  BEST_PRACTICES = 'BEST_PRACTICES'
}

export enum LessonStatus {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  MASTERED = 'MASTERED'
}
