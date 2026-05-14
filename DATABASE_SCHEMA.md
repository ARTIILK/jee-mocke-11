# DATABASE SCHEMA - JEE Mocke Education Platform

## Overview
PostgreSQL database with Prisma ORM. Designed for scalability and performance.

---

## Entity Relationship Diagram

```
User ───────┬─────── UserProfile
            │
            ├─────── UserStats
            │
            ├─────── ExamAttempt
            │         │
            │         └───── Answer
            │
            ├─────── Achievement
            │
            ├─────── Streak
            │
            ├─────── Follows
            │
            └─────── Activity

Question ────┬─────── QuestionOption
             │
             ├─────── QuestionTag
             │
             └─────── Subject

Exam ───────┬─────── ExamSection
            │
            └─────── ExamQuestion

Topic ──────┬─────── Subject
           │
           └─────── Topic

LeaderboardEntry
DailyChallenge
```

---

## Schema Definition

### User (Managed by Clerk - extended profile)
```prisma
model User {
  id            String    @id @default(cuid())
  clerkId       String    @unique  // Clerk user ID
  email         String    @unique
  name          String?
  avatar        String?
  bio           String?
  role          Role      @default(STUDENT)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  profile       UserProfile?
  stats         UserStats?
  attempts      ExamAttempt[]
  achievements  Achievement[]
  streaks       Streak[]
  activities    Activity[]
  follows       Follow[]  @relation("Following")
  followers     Follow[]  @relation("Followers")
  dailyChallenges DailyChallenge[]
}

enum Role {
  STUDENT
  TEACHER
  ADMIN
}
```

### UserProfile
```prisma
model UserProfile {
  id          String   @id @default(cuid())
  userId      String   @unique
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  displayName String?
  avatar      String?
  bio         String?
  location    String?
  website     String?
  timezone    String   @default("Asia/Kolkata")
  preferences Json     @default("{}")
  level       Int      @default(1)
  xp          Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### UserStats
```prisma
model UserStats {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  totalExams      Int      @default(0)
  totalQuestions  Int      @default(0)
  correctAnswers  Int      @default(0)
  averageScore    Float    @default(0)
  bestScore       Float    @default(0)
  totalTimeSpent  Int      @default(0)  // seconds
  currentStreak   Int      @default(0)
  longestStreak   Int      @default(0)
  rank            Int      @default(0)
  subjectScores   Json     @default("{}")  // { math: 85, physics: 72 }
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

### Subject
```prisma
model Subject {
  id          String     @id @default(cuid())
  name        String
  slug        String     @unique
  description String?
  icon        String?
  color       String     @default("#6366F1")
  order       Int        @default(0)
  topics      Topic[]
  questions   Question[]
  exams       Exam[]
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}
```

### Topic
```prisma
model Topic {
  id          String    @id @default(cuid())
  name        String
  slug        String
  subjectId   String
  subject     Subject   @relation(fields: [subjectId], references: [id], onDelete: Cascade)
  description String?
  order       Int       @default(0)
  questions   Question[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@unique([subjectId, slug])
}
```

### Question
```prisma
model Question {
  id           String           @id @default(cuid())
  content      String           @db.Text
  questionType QuestionType
  difficulty   Difficulty       @default(MEDIUM)
  explanation  String?          @db.Text
  subjectId    String
  subject      Subject         @relation(fields: [subjectId], references: [id], onDelete: Cascade)
  topicId      String?
  topic        Topic?           @relation(fields: [topicId], references: [id], onDelete: SetNull)
  options      QuestionOption[]
  tags         QuestionTag[]
  answers      Answer[]
  createdAt    DateTime         @default(now())
  updatedAt    DateTime         @updatedAt

  @@index([subjectId])
  @@index([difficulty])
}

enum QuestionType {
  SINGLE_CHOICE
  MULTIPLE_CHOICE
  INTEGER
  MATCHING
}

enum Difficulty {
  EASY
  MEDIUM
  HARD
}
```

### QuestionOption
```prisma
model QuestionOption {
  id         String   @id @default(cuid())
  questionId String
  question   Question @relation(fields: [questionId], references: [id], onDelete: Cascade)
  content    String
  isCorrect  Boolean  @default(false)
  order      Int      @default(0)
}
```

### QuestionTag
```prisma
model QuestionTag {
  id         String   @id @default(cuid())
  questionId String
  question   Question @relation(fields: [questionId], references: [id], onDelete: Cascade)
  tag        String
  createdAt  DateTime @default(now())

  @@unique([questionId, tag])
}
```

### Exam
```prisma
model Exam {
  id            String        @id @default(cuid())
  title         String
  slug          String        @unique
  description   String?
  examType      ExamType
  duration      Int           // minutes
  totalMarks    Int
  totalQuestions Int
  isPublished   Boolean       @default(false)
  isPremium     Boolean       @default(false)
  subjectId     String?
  subject       Subject?      @relation(fields: [subjectId], references: [id], onDelete: SetNull)
  sections      ExamSection[]
  questions     ExamQuestion[]
  attempts      ExamAttempt[]
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt

  @@index([subjectId])
  @@index([isPublished])
}

enum ExamType {
  MOCK_TEST
  PRACTICE
  CHAPTER_TEST
  FULL_SYLLABUS
  CHALLENGE
}
```

### ExamSection
```prisma
model ExamSection {
  id       String   @id @default(cuid())
  examId   String
  exam     Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  name     String
  order    Int      @default(0)
  duration Int?     // Optional section-specific duration
}
```

### ExamQuestion
```prisma
model ExamQuestion {
  id        String   @id @default(cuid())
  examId    String
  exam      Exam     @relation(fields: [examId], references: [id], onDelete: Cascade)
  questionId String
  question  Question @relation(fields: [questionId], references: [id], onDelete: Cascade)
  order     Int
  marks     Float    @default(1)

  @@unique([examId, questionId])
}
```

### ExamAttempt
```prisma
model ExamAttempt {
  id           String        @id @default(cuid())
  userId       String
  user         User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  examId       String
  exam         Exam          @relation(fields: [examId], references: [id], onDelete: Cascade)
  status       AttemptStatus @default(IN_PROGRESS)
  score        Float?
  percentage   Float?
  timeSpent    Int           // seconds
  startedAt    DateTime      @default(now())
  submittedAt  DateTime?
  answers      Answer[]
  createdAt    DateTime      @default(now())

  @@unique([userId, examId])  // One attempt per exam per user
  @@index([userId])
  @@index([examId])
}

enum AttemptStatus {
  IN_PROGRESS
  SUBMITTED
  GRADED
}
```

### Answer
```prisma
model Answer {
  id              String        @id @default(cuid())
  attemptId       String
  attempt         ExamAttempt  @relation(fields: [attemptId], references: [id], onDelete: Cascade)
  questionId      String
  question        Question      @relation(fields: [questionId], references: [id], onDelete: Cascade)
  selectedOptions String[]      // Array of option IDs
  textAnswer      String?       // For integer type
  isCorrect       Boolean?
  marksObtained   Float?
  timeTaken       Int?          // seconds
  createdAt       DateTime      @default(now())

  @@unique([attemptId, questionId])
}
```

### Achievement
```prisma
model Achievement {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  type        AchievementType
  title       String
  description String?
  icon        String?
  xpReward    Int      @default(0)
  achievedAt  DateTime @default(now())

  @@unique([userId, type])
}

enum AchievementType {
  FIRST_EXAM
  PERFECT_SCORE
  STREAK_7_DAYS
  STREAK_30_DAYS
  TOP_10_RANK
  SPEED_DEMON
  CONSISTENT
  PERFECT_CHAPTER
  QUIZ_MASTER
  EARLY_BIRD
}
```

### Streak
```prisma
model Streak {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  currentStreak Int    @default(0)
  longestStreak Int    @default(0)
  lastActiveDate DateTime
  totalActiveDays Int  @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@unique([userId])
}
```

### Follow
```prisma
model Follow {
  id          String   @id @default(cuid())
  followerId  String
  follower    User     @relation("Following", fields: [followerId], references: [id], onDelete: Cascade)
  followingId String
  following   User     @relation("Followers", fields: [followingId], references: [id], onDelete: Cascade)
  createdAt   DateTime @default(now())

  @@unique([followerId, followingId])
  @@index([followerId])
  @@index([followingId])
}
```

### Activity
```prisma
model Activity {
  id        String       @id @default(cuid())
  userId    String
  user      User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  type      ActivityType
  metadata  Json         @default("{}")
  createdAt DateTime     @default(now())

  @@index([userId])
  @@index([createdAt])
}

enum ActivityType {
  EXAM_COMPLETED
  ACHIEVEMENT_UNLOCKED
  STREAK_MILESTONE
  FOLLOWER_GAINED
  RANK_CHANGED
  CHALLENGE_WON
}
```

### DailyChallenge
```prisma
model DailyChallenge {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  date        DateTime @db.Date
  challengeId String
  completed   Boolean  @default(false)
  xpEarned    Int      @default(0)
  createdAt   DateTime @default(now())

  @@unique([userId, date])
}
```

### LeaderboardEntry
```prisma
model LeaderboardEntry {
  id          String   @id @default(cuid())
  period      String   // "daily", "weekly", "monthly", "all_time"
  userId      String
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  rank        Int
  score       Float
  examCount   Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@unique([period, userId])
  @@index([period, rank])
}
```

---

## Indexes

```prisma
// Performance indexes
@@index([userId])
@@index([examId])
@@index([subjectId])
@@index([difficulty])
@@index([createdAt])

// Unique constraints
@@unique([clerkId])
@@unique([email])
@@unique([userId, examId])
@@unique([userId, date])
@@unique([period, userId])
```

---

## Migrations Strategy

1. Initial migration: Core tables
2. Add indexes after data grows
3. Use `乒乓` for schema changes in development

---

## Seed Data Plan

- 3 subjects (Math, Physics, Chemistry)
- 10 topics per subject
- 50 questions per subject (mixed difficulty)
- Sample exams (1 full syllabus, 3 chapter tests)