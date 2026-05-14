export type Role = 'STUDENT' | 'TEACHER' | 'ADMIN'

export type QuestionType =
  | 'SINGLE_CHOICE'
  | 'MULTIPLE_CHOICE'
  | 'INTEGER'
  | 'MATCHING'

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD'

export type ExamType =
  | 'MOCK_TEST'
  | 'PRACTICE'
  | 'CHAPTER_TEST'
  | 'FULL_SYLLABUS'
  | 'CHALLENGE'

export type AttemptStatus = 'IN_PROGRESS' | 'SUBMITTED' | 'GRADED'

export type AchievementType =
  | 'FIRST_EXAM'
  | 'PERFECT_SCORE'
  | 'STREAK_7_DAYS'
  | 'STREAK_30_DAYS'
  | 'TOP_10_RANK'
  | 'SPEED_DEMON'
  | 'CONSISTENT'
  | 'PERFECT_CHAPTER'
  | 'QUIZ_MASTER'
  | 'EARLY_BIRD'

export type ActivityType =
  | 'EXAM_COMPLETED'
  | 'ACHIEVEMENT_UNLOCKED'
  | 'STREAK_MILESTONE'
  | 'FOLLOWER_GAINED'
  | 'RANK_CHANGED'
  | 'CHALLENGE_WON'

export interface User {
  id: string
  clerkId: string
  email: string
  name: string | null
  avatar: string | null
  bio: string | null
  role: Role
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  id: string
  userId: string
  displayName: string | null
  avatar: string | null
  bio: string | null
  location: string | null
  website: string | null
  timezone: string
  preferences: Record<string, unknown>
  level: number
  xp: number
}

export interface UserStats {
  id: string
  userId: string
  totalExams: number
  totalQuestions: number
  correctAnswers: number
  averageScore: number
  bestScore: number
  totalTimeSpent: number
  currentStreak: number
  longestStreak: number
  rank: number
  subjectScores: Record<string, number>
}

export interface Subject {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  color: string
  order: number
}

export interface Topic {
  id: string
  name: string
  slug: string
  subjectId: string
  description: string | null
  order: number
}

export interface Question {
  id: string
  content: string
  questionType: QuestionType
  difficulty: Difficulty
  explanation: string | null
  subjectId: string
  topicId: string | null
  options?: QuestionOption[]
  tags?: string[]
}

export interface QuestionOption {
  id: string
  questionId: string
  content: string
  isCorrect: boolean
  order: number
}

export interface Exam {
  id: string
  title: string
  slug: string
  description: string | null
  examType: ExamType
  duration: number
  totalMarks: number
  totalQuestions: number
  isPublished: boolean
  isPremium: boolean
  subjectId: string | null
}

export interface ExamAttempt {
  id: string
  userId: string
  examId: string
  status: AttemptStatus
  score: number | null
  percentage: number | null
  timeSpent: number
  startedAt: Date
  submittedAt: Date | null
}

export interface Answer {
  id: string
  attemptId: string
  questionId: string
  selectedOptions: string[]
  textAnswer: string | null
  isCorrect: boolean | null
  marksObtained: number | null
  timeTaken: number | null
}

export interface Achievement {
  id: string
  userId: string
  type: AchievementType
  title: string
  description: string | null
  icon: string | null
  xpReward: number
  achievedAt: Date
}

export interface LeaderboardEntry {
  id: string
  period: string
  userId: string
  rank: number
  score: number
  examCount: number
  user?: User
}

export interface Activity {
  id: string
  userId: string
  type: ActivityType
  metadata: Record<string, unknown>
  createdAt: Date
  user?: User
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasMore: boolean
  }
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: Record<string, string[]>
  }
}