# API DESIGN - JEE Mocke Education Platform

## API Architecture

### Approach
- **Primary**: Server Actions for mutations
- **Secondary**: Route Handlers for special cases (webhooks, streaming)
- **Pattern**: RESTful naming within Server Actions

---

## Server Actions

### Authentication
```typescript
// actions/auth.ts
'use server'

// No auth actions needed - Clerk handles everything
// Profile management
export async function updateProfile(data: ProfileFormData): Promise<User>
export async function uploadAvatar(formData: FormData): Promise<string>
```

### Users
```typescript
// actions/users.ts
'use server'

export async function getUser(id: string): Promise<User | null>
export async function getUserByClerkId(clerkId: string): Promise<User | null>
export async function getUserProfile(username: string): Promise<PublicProfile>
export async function updateUserStats(userId: string, stats: StatsUpdate): Promise<UserStats>
export async function getLeaderboard(period: 'daily' | 'weekly' | 'monthly' | 'all'): Promise<LeaderboardEntry[]>
export async function getUserRank(userId: string): Promise<number>
```

### Exams
```typescript
// actions/exams.ts
'use server'

export async function getExams(filters?: ExamFilters): Promise<PaginatedExams>
export async function getExam(id: string): Promise<Exam>
export async function getExamQuestions(examId: string): Promise<ExamQuestion[]>
export async function startExam(examId: string): Promise<ExamAttempt>
export async function submitAnswer(attemptId: string, questionId: string, answer: AnswerData): Promise<Answer>
export async function submitExam(attemptId: string): Promise<ExamAttempt>
export async function getExamResult(attemptId: string): Promise<ExamResult>
export async function getUserAttempts(userId: string): Promise<ExamAttempt[]>
export async function createExam(data: CreateExamInput): Promise<Exam>  // Admin/Teacher
export async function publishExam(examId: string): Promise<Exam>       // Admin/Teacher
```

### Questions
```typescript
// actions/questions.ts
'use server'

export async function getQuestions(filters?: QuestionFilters): Promise<PaginatedQuestions>
export async function getQuestion(id: string): Promise<Question>
export async function createQuestion(data: CreateQuestionInput): Promise<Question>
export async function updateQuestion(id: string, data: UpdateQuestionInput): Promise<Question>
export async function deleteQuestion(id: string): Promise<void>
export async function getQuestionByTopic(topicId: string): Promise<Question[]>
```

### Subjects & Topics
```typescript
// actions/subjects.ts
'use server'

export async function getSubjects(): Promise<Subject[]>
export async function getSubject(slug: string): Promise<Subject>
export async function getTopics(subjectSlug: string): Promise<Topic[]>
export async function getTopic(slug: string): Promise<Topic>
```

### Analytics
```typescript
// actions/analytics.ts
'use server'

export async function getUserAnalytics(userId: string): Promise<UserAnalytics>
export async function getSubjectPerformance(userId: string, subjectId: string): Promise<SubjectPerformance>
export async function getWeakTopics(userId: string): Promise<TopicPerformance[]>
export async function getProgressHistory(userId: string, range: DateRange): Promise<ProgressData[]>
export async function getStreakInfo(userId: string): Promise<StreakInfo>
```

### Social
```typescript
// actions/social.ts
'use server'

export async function followUser(userId: string): Promise<void>
export async function unfollowUser(userId: string): Promise<void>
export async function getFollowers(userId: string): Promise<User[]>
export async function getFollowing(userId: string): Promise<User[]>
export async function getActivityFeed(userId: string): Promise<Activity[]>
```

### Gamification
```typescript
// actions/gamification.ts
'use server'

export async function getAchievements(userId: string): Promise<Achievement[]>
export async function checkAchievements(userId: string): Promise<Achievement[]>
export async function getDailyChallenges(userId: string): Promise<DailyChallenge[]>
export async function completeChallenge(challengeId: string): Promise<DailyChallenge>
export async function getXPProgress(userId: string): Promise<XPProgress>
```

---

## Route Handlers

### Webhooks
```typescript
// app/api/webhooks/clerk/route.ts
POST /api/webhooks/clerk
// Handle user.created, user.updated, user.deleted events
```

```typescript
// app/api/webhooks/stripe/route.ts
POST /api/webhooks/stripe
// Handle subscription events (future)
```

### API Endpoints (if needed)
```typescript
// app/api/health/route.ts
GET /api/health

// app/api/leaderboard/route.ts
GET /api/leaderboard?period=weekly

// app/api/search/route.ts
GET /api/search?q=query&type=questions|exams|users
```

---

## Response Patterns

### Success Response
```typescript
{
  success: true,
  data: T
}
```

### Error Response
```typescript
{
  success: false,
  error: {
    code: 'VALIDATION_ERROR' | 'NOT_FOUND' | 'UNAUTHORIZED' | 'SERVER_ERROR',
    message: string,
    details?: Record<string, string[]>
  }
}
```

### Paginated Response
```typescript
{
  success: true,
  data: T[],
  pagination: {
    page: number,
    limit: number,
    total: number,
    totalPages: number,
    hasMore: boolean
  }
}
```

---

## Validation Strategy

### Server-Side Validation (Zod)
```typescript
// lib/validations/auth.ts
export const updateProfileSchema = z.object({
  displayName: z.string().min(2).max(50).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  timezone: z.string().optional(),
})

// lib/validations/exam.ts
export const submitAnswerSchema = z.object({
  attemptId: z.string().cuid(),
  questionId: z.string().cuid(),
  selectedOptions: z.array(z.string()).optional(),
  textAnswer: z.string().optional(),
})
```

### Client-Side Validation
- Same Zod schemas shared via utility
- React Hook Form for form handling
- Real-time validation feedback

---

## Error Handling

### Error Types
```typescript
type AppErrorCode =
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'RATE_LIMITED'
  | 'SERVER_ERROR'
  | 'EXAM_EXPIRED'
  | 'ATTEMPT_NOT_FOUND'
  | 'QUESTION_NOT_FOUND'
```

### Error Handler
```typescript
// lib/errors.ts
export class AppError extends Error {
  constructor(
    public code: AppErrorCode,
    message: string,
    public details?: Record<string, string[]>
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function handleError(error: unknown): AppError {
  if (error instanceof AppError) return error
  if (error instanceof z.ZodError) {
    return new AppError('VALIDATION_ERROR', 'Invalid data', error.flatten().fieldErrors)
  }
  return new AppError('SERVER_ERROR', 'Something went wrong')
}
```

---

## Rate Limiting

### Implementation
- Use Upstash Redis for rate limiting (future)
- For MVP: Basic in-memory or Vercel's built-in

### Limits
- API Routes: 100 requests per minute
- Exam submissions: 10 per minute
- Auth actions: 5 per minute

---

## Caching Strategy

### Server Actions
- Use `revalidatePath()` for mutations
- Use `revalidateTag()` for custom caching (future)

### Static Data
- Subjects, topics: Cache for 1 hour
- Public leaderboard: Cache for 5 minutes

### Dynamic Data
- User stats: No cache (real-time)
- Exam questions: Cache during exam session

---

## Type Definitions

### API Types
```typescript
// types/api.ts
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: ApiError }

export type ApiError = {
  code: string
  message: string
  details?: Record<string, string[]>
}

export type PaginatedResponse<T> = {
  data: T[]
  pagination: Pagination
}

export type Pagination = {
  page: number
  limit: number
  total: number
  totalPages: number
  hasMore: boolean
}
```

---

## Testing Strategy

### Unit Tests
```typescript
// __tests__/lib/validations.test.ts
describe('validations', () => {
  it('should validate exam creation', () => {
    const result = createExamSchema.safeParse(validInput)
    expect(result.success).toBe(true)
  })
})
```

### Integration Tests
```typescript
// __tests__/actions/exams.test.ts
describe('submitAnswer', () => {
  it('should submit answer and return result', async () => {
    const result = await submitAnswer(validAttemptId, validQuestionId, validAnswer)
    expect(result.isCorrect).toBeDefined()
  })
})
```

---

## Documentation

### API Documentation
- JSDoc on all Server Actions
- Swagger/OpenAPI for Route Handlers (future)
- TypeScript types as documentation

### Examples
```typescript
/**
 * Start a new exam attempt
 * @param examId - The exam ID to start
 * @returns The new exam attempt with questions
 * @throws {AppError} - If exam not found or already attempted
 */
export async function startExam(examId: string): Promise<ExamAttempt>
```