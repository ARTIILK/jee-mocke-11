"use server"

import { z } from "zod"

// Validation schemas
export const submitAnswerSchema = z.object({
  attemptId: z.string().min(1, "Attempt ID is required"),
  questionId: z.string().min(1, "Question ID is required"),
  selectedOption: z.string().optional(),
  textAnswer: z.string().optional(),
})

export const createExamSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(200),
  description: z.string().optional(),
  examType: z.enum(["MOCK_TEST", "PRACTICE", "CHAPTER_TEST", "FULL_SYLLABUS", "CHALLENGE"]),
  duration: z.number().int().min(5).max(300),
  totalQuestions: z.number().int().min(1).max(200),
  totalMarks: z.number().int().min(1).max(1000),
  subjectId: z.string().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
})

export const updateProfileSchema = z.object({
  displayName: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  timezone: z.string().optional(),
})

// Types
export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>
export type CreateExamInput = z.infer<typeof createExamSchema>
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>

// Server Actions

/**
 * Get all exams with optional filters
 */
export async function getExams(filters?: {
  subject?: string
  examType?: string
  difficulty?: string
  search?: string
  page?: number
  limit?: number
}) {
  // Mock data for now - in production, query database
  const mockExams = [
    {
      id: "1",
      title: "JEE Main Full Syllabus Test - 1",
      description: "Complete mock test covering all topics",
      examType: "MOCK_TEST",
      duration: 180,
      totalQuestions: 75,
      totalMarks: 300,
      subject: "All Subjects",
      difficulty: "Hard",
      attempts: 12453,
      rating: 4.8,
      isPremium: false,
    },
    {
      id: "2",
      title: "Physics - Mechanics Mock Test",
      description: "Test your understanding of Newtonian physics",
      examType: "CHAPTER_TEST",
      duration: 60,
      totalQuestions: 25,
      totalMarks: 100,
      subject: "Physics",
      difficulty: "Medium",
      attempts: 8932,
      rating: 4.6,
      isPremium: false,
    },
  ]

  return {
    success: true,
    data: mockExams,
    pagination: {
      page: 1,
      limit: 10,
      total: 2,
      totalPages: 1,
      hasMore: false,
    },
  }
}

/**
 * Get a single exam by ID
 */
export async function getExam(id: string) {
  if (!id) {
    return { success: false, error: { code: "NOT_FOUND", message: "Exam not found" } }
  }

  // Mock exam data
  const exam = {
    id,
    title: "JEE Main Full Syllabus Test - 1",
    description: "Complete mock test covering all topics from Physics, Chemistry, and Mathematics.",
    examType: "MOCK_TEST",
    duration: 180,
    totalQuestions: 75,
    totalMarks: 300,
    subject: "All Subjects",
    difficulty: "Hard",
    attempts: 12453,
    rating: 4.8,
    ratingCount: 3421,
    isPremium: false,
    instructions: [
      "This test contains 75 questions across Physics, Chemistry, and Mathematics.",
      "Each question carries 4 marks. There is no negative marking.",
      "You have 180 minutes to complete the test.",
    ],
    structure: [
      { section: "Physics", questions: 25, marks: 100 },
      { section: "Chemistry", questions: 25, marks: 100 },
      { section: "Mathematics", questions: 25, marks: 100 },
    ],
  }

  return { success: true, data: exam }
}

/**
 * Get exam questions
 */
export async function getExamQuestions(examId: string) {
  // Mock questions
  const questions = [
    {
      id: "1",
      content: "A particle moves along a circular path of radius r with constant speed v. The time period of revolution is T. The centripetal acceleration is:",
      options: [
        { id: "a", content: "v²/r" },
        { id: "b", content: "v/r" },
        { id: "c", content: "vT/r" },
        { id: "d", content: "rv²" },
      ],
      correctAnswer: "a",
      marks: 4,
      topic: "Physics",
    },
    {
      id: "2",
      content: "Two charges +q and -q are placed at a distance 'a' apart. The electric field at a point on the line joining them at a distance x from +q is:",
      options: [
        { id: "a", content: "kq/x²" },
        { id: "b", content: "kq/(a-x)²" },
        { id: "c", content: "kq/x² - kq/(a-x)²" },
        { id: "d", content: "kq/x² + kq/(a-x)²" },
      ],
      correctAnswer: "c",
      marks: 4,
      topic: "Physics",
    },
  ]

  return { success: true, data: questions }
}

/**
 * Start a new exam attempt
 */
export async function startExam(examId: string) {
  // Validate input
  if (!examId) {
    return { success: false, error: { code: "VALIDATION_ERROR", message: "Exam ID is required" } }
  }

  // Mock attempt creation
  const attempt = {
    id: `attempt_${Date.now()}`,
    examId,
    status: "IN_PROGRESS",
    startedAt: new Date(),
    answers: [],
  }

  return { success: true, data: attempt }
}

/**
 * Submit an answer for a question
 */
export async function submitAnswer(data: SubmitAnswerInput) {
  // Validate input
  const validated = submitAnswerSchema.safeParse(data)
  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  // Mock answer submission
  const answer = {
    id: `answer_${Date.now()}`,
    attemptId: data.attemptId,
    questionId: data.questionId,
    selectedOption: data.selectedOption,
    textAnswer: data.textAnswer,
    submittedAt: new Date(),
  }

  return { success: true, data: answer }
}

/**
 * Submit an entire exam
 */
export async function submitExam(attemptId: string) {
  if (!attemptId) {
    return { success: false, error: { code: "VALIDATION_ERROR", message: "Attempt ID is required" } }
  }

  // Mock exam submission
  const result = {
    id: attemptId,
    status: "SUBMITTED",
    submittedAt: new Date(),
    score: null,
    percentage: null,
  }

  return { success: true, data: result }
}

/**
 * Get user attempts
 */
export async function getUserAttempts(userId: string) {
  // Mock attempts
  const attempts = [
    {
      id: "attempt_1",
      examId: "1",
      examTitle: "JEE Main Full Syllabus Test - 1",
      status: "SUBMITTED",
      score: 245,
      percentage: 82,
      timeSpent: 165,
      submittedAt: new Date("2024-01-15"),
    },
    {
      id: "attempt_2",
      examId: "2",
      examTitle: "Physics - Mechanics",
      status: "SUBMITTED",
      score: 92,
      percentage: 92,
      timeSpent: 45,
      submittedAt: new Date("2024-01-12"),
    },
  ]

  return { success: true, data: attempts }
}

/**
 * Get leaderboard
 */
export async function getLeaderboard(period: "daily" | "weekly" | "monthly" | "all" = "all") {
  // Mock leaderboard data
  const entries = [
    { rank: 1, userId: "1", name: "Priya Sharma", avatar: "PS", score: 12450, exams: 156, change: 2 },
    { rank: 2, userId: "2", name: "Rahul Kumar", avatar: "RK", score: 11890, exams: 142, change: -1 },
    { rank: 3, userId: "3", name: "Amit Patel", avatar: "AP", score: 11240, exams: 138, change: 0 },
    { rank: 4, userId: "4", name: "Sneha Reddy", avatar: "SR", score: 10890, exams: 134, change: 3 },
    { rank: 5, userId: "5", name: "Vikram Singh", avatar: "VS", score: 10450, exams: 128, change: -2 },
  ]

  return { success: true, data: entries }
}

/**
 * Get user analytics
 */
export async function getUserAnalytics(userId: string) {
  // Mock analytics data
  const analytics = {
    totalExams: 42,
    averageScore: 78,
    totalStudyTime: 48, // hours
    currentStreak: 7,
    longestStreak: 21,
    subjectScores: {
      physics: 78,
      chemistry: 85,
      mathematics: 72,
    },
    recentPerformance: [
      { date: "2024-01-15", score: 85 },
      { date: "2024-01-14", score: 78 },
      { date: "2024-01-13", score: 82 },
      { date: "2024-01-12", score: 75 },
      { date: "2024-01-11", score: 80 },
    ],
    weakTopics: [
      { topic: "Electrostatics", score: 58 },
      { topic: "Current Electricity", score: 62 },
    ],
    achievements: [
      { type: "FIRST_EXAM", title: "First Exam", achievedAt: new Date("2024-01-01") },
      { type: "STREAK_7_DAYS", title: "7-Day Streak", achievedAt: new Date("2024-01-10") },
    ],
  }

  return { success: true, data: analytics }
}

/**
 * Update user profile
 */
export async function updateProfile(data: UpdateProfileInput) {
  const validated = updateProfileSchema.safeParse(data)
  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  // Mock profile update
  const profile = {
    displayName: data.displayName,
    bio: data.bio,
    location: data.location,
    timezone: data.timezone,
    updatedAt: new Date(),
  }

  return { success: true, data: profile }
}

/**
 * Get subjects
 */
export async function getSubjects() {
  const subjects = [
    { id: "1", name: "Physics", slug: "physics", color: "#3B82F6", icon: "⚛️" },
    { id: "2", name: "Chemistry", slug: "chemistry", color: "#10B981", icon: "🧪" },
    { id: "3", name: "Mathematics", slug: "mathematics", color: "#F59E0B", icon: "📐" },
  ]

  return { success: true, data: subjects }
}

/**
 * Get topics for a subject
 */
export async function getTopics(subjectSlug: string) {
  const topics = {
    physics: [
      { id: "1", name: "Mechanics", slug: "mechanics" },
      { id: "2", name: "Thermodynamics", slug: "thermodynamics" },
      { id: "3", name: "Wave Motion", slug: "wave-motion" },
      { id: "4", name: "Optics", slug: "optics" },
      { id: "5", name: "Electrostatics", slug: "electrostatics" },
    ],
    chemistry: [
      { id: "1", name: "Physical Chemistry", slug: "physical-chemistry" },
      { id: "2", name: "Organic Chemistry", slug: "organic-chemistry" },
      { id: "3", name: "Inorganic Chemistry", slug: "inorganic-chemistry" },
    ],
    mathematics: [
      { id: "1", name: "Algebra", slug: "algebra" },
      { id: "2", name: "Calculus", slug: "calculus" },
      { id: "3", name: "Trigonometry", slug: "trigonometry" },
    ],
  }

  const subjectTopics = topics[subjectSlug as keyof typeof topics] || []

  return { success: true, data: subjectTopics }
}