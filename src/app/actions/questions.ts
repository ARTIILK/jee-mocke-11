"use server"

import { z } from "zod"

// Validation schemas
export const createQuestionSchema = z.object({
  content: z.string().min(10, "Question content must be at least 10 characters"),
  questionType: z.enum(["SINGLE_CHOICE", "MULTIPLE_CHOICE", "INTEGER", "MATCHING"]),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
  subjectId: z.string().min(1, "Subject is required"),
  topicId: z.string().optional(),
  explanation: z.string().optional(),
  options: z
    .array(
      z.object({
        content: z.string().min(1, "Option content is required"),
        isCorrect: z.boolean(),
      })
    )
    .min(2, "At least 2 options are required"),
  tags: z.array(z.string()).optional(),
})

export const getQuestionsSchema = z.object({
  subject: z.string().optional(),
  topic: z.string().optional(),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
})

export type CreateQuestionInput = z.infer<typeof createQuestionSchema>
export type GetQuestionsInput = z.infer<typeof getQuestionsSchema>

// Mock questions database
const mockQuestions = [
  {
    id: "1",
    content: "A particle moves along a circular path of radius r with constant speed v. The centripetal acceleration is:",
    questionType: "SINGLE_CHOICE",
    difficulty: "MEDIUM",
    subjectId: "physics",
    topicId: "mechanics",
    explanation: "Centripetal acceleration is given by v²/r for uniform circular motion.",
    options: [
      { id: "a", content: "v²/r", isCorrect: true },
      { id: "b", content: "v/r" },
      { id: "c", content: "vT/r" },
      { id: "d", content: "rv²" },
    ],
    tags: ["circular motion", "centripetal"],
    marks: 4,
    solved: 12453,
    accuracy: 78,
  },
  {
    id: "2",
    content: "The work done in moving a charge of 2C across two points having potential difference 10V is:",
    questionType: "SINGLE_CHOICE",
    difficulty: "EASY",
    subjectId: "physics",
    topicId: "electrostatics",
    explanation: "Work done = qV = 2 × 10 = 20J",
    options: [
      { id: "a", content: "20J", isCorrect: true },
      { id: "b", content: "5J" },
      { id: "c", content: "2J" },
      { id: "d", content: "10J" },
    ],
    tags: ["electrostatics", "work"],
    marks: 4,
    solved: 8932,
    accuracy: 85,
  },
  {
    id: "3",
    content: "The number of sigma bonds in benzene is:",
    questionType: "SINGLE_CHOICE",
    difficulty: "EASY",
    subjectId: "chemistry",
    topicId: "organic",
    explanation: "Benzene has 12 sigma bonds: 6 C-H and 6 C-C bonds.",
    options: [
      { id: "a", content: "6" },
      { id: "b", content: "12", isCorrect: true },
      { id: "c", content: "18" },
      { id: "d", content: "3" },
    ],
    tags: ["benzene", "organic", "sigma bonds"],
    marks: 4,
    solved: 10234,
    accuracy: 72,
  },
  {
    id: "4",
    content: "The integral ∫(x² + 1)/(x² - 1) dx equals:",
    questionType: "SINGLE_CHOICE",
    difficulty: "HARD",
    subjectId: "mathematics",
    topicId: "calculus",
    explanation: "Using partial fractions, the integral simplifies to x + ln|(x+1)/(x-1)| + C",
    options: [
      { id: "a", content: "x + ln|(x-1)/(x+1)| + C" },
      { id: "b", content: "x + 2tan⁻¹x + C" },
      { id: "c", content: "x + ln|(x+1)/(x-1)| + C", isCorrect: true },
      { id: "d", content: "x + tan⁻¹x + C" },
    ],
    tags: ["integration", "calculus"],
    marks: 4,
    solved: 4521,
    accuracy: 45,
  },
]

/**
 * Get questions with filters
 */
export async function getQuestions(input: GetQuestionsInput) {
  const validated = getQuestionsSchema.safeParse(input)

  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid filters",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  let questions = [...mockQuestions]

  // Apply filters
  if (validated.data.subject) {
    questions = questions.filter((q) => q.subjectId === validated.data.subject)
  }

  if (validated.data.difficulty) {
    questions = questions.filter((q) => q.difficulty === validated.data.difficulty)
  }

  if (validated.data.search) {
    const searchLower = validated.data.search.toLowerCase()
    questions = questions.filter(
      (q) =>
        q.content.toLowerCase().includes(searchLower) ||
        q.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
    )
  }

  // Pagination
  const page = validated.data.page
  const limit = validated.data.limit
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedQuestions = questions.slice(startIndex, endIndex)

  return {
    success: true,
    data: paginatedQuestions,
    pagination: {
      page,
      limit,
      total: questions.length,
      totalPages: Math.ceil(questions.length / limit),
      hasMore: endIndex < questions.length,
    },
  }
}

/**
 * Get a single question by ID
 */
export async function getQuestion(questionId: string) {
  const question = mockQuestions.find((q) => q.id === questionId)

  if (!question) {
    return { success: false, error: { code: "NOT_FOUND", message: "Question not found" } }
  }

  return { success: true, data: question }
}

/**
 * Create a new question (admin/teacher only)
 */
export async function createQuestion(input: CreateQuestionInput) {
  const validated = createQuestionSchema.safeParse(input)

  if (!validated.success) {
    return {
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Invalid question data",
        details: validated.error.flatten().fieldErrors,
      },
    }
  }

  const question = {
    id: `q_${Date.now()}`,
    ...validated.data,
    createdAt: new Date(),
    solved: 0,
    accuracy: 0,
  }

  return { success: true, data: question }
}

/**
 * Get similar questions
 */
export async function getSimilarQuestions(questionId: string, limit: number = 5) {
  const question = mockQuestions.find((q) => q.id === questionId)

  if (!question) {
    return { success: false, error: { code: "NOT_FOUND", message: "Question not found" } }
  }

  // Find similar questions by topic
  const similar = mockQuestions
    .filter((q) => q.id !== questionId && q.topicId === question.topicId)
    .slice(0, limit)

  return { success: true, data: similar }
}

/**
 * Get questions by topic
 */
export async function getQuestionsByTopic(topicId: string, limit: number = 20) {
  const questions = mockQuestions.filter((q) => q.topicId === topicId).slice(0, limit)

  return { success: true, data: questions }
}

/**
 * Get question statistics
 */
export async function getQuestionStats() {
  const stats = {
    total: mockQuestions.length,
    bySubject: {
      physics: mockQuestions.filter((q) => q.subjectId === "physics").length,
      chemistry: mockQuestions.filter((q) => q.subjectId === "chemistry").length,
      mathematics: mockQuestions.filter((q) => q.subjectId === "mathematics").length,
    },
    byDifficulty: {
      easy: mockQuestions.filter((q) => q.difficulty === "EASY").length,
      medium: mockQuestions.filter((q) => q.difficulty === "MEDIUM").length,
      hard: mockQuestions.filter((q) => q.difficulty === "HARD").length,
    },
  }

  return { success: true, data: stats }
}

/**
 * Report a question (for flagging inappropriate content)
 */
export async function reportQuestion(questionId: string, reason: string) {
  if (!questionId || !reason) {
    return {
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Question ID and reason are required" },
    }
  }

  return { success: true, data: { message: "Question reported successfully" } }
}