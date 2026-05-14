# ARCHITECTURE - JEE Mocke Education Platform

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js)                       │
├─────────────────────────────────────────────────────────────────┤
│  Pages Router    │    App Router    │    API Routes            │
│  (Legacy)        │    (Primary)      │    (Server Actions)      │
└────────┬─────────────────┬──────────────────────┬──────────────┘
         │                 │                      │
         ▼                 ▼                      ▼
┌─────────────────────────────────────────────────────────────────┐
│                     NEXT.JS API LAYER                           │
├─────────────────────────────────────────────────────────────────┤
│  Route Handlers  │  Server Actions  │  Middleware             │
└────────┬──────────────────────────────┬────────────────────────┘
         │                              │
         ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                         │
├─────────────────────────────────────────────────────────────────┤
│  Auth Service    │  Exam Service   │  Analytics Service       │
│  Gamification    │  Social Service │  AI Service              │
└────────┬──────────────────────────────┬────────────────────────┘
         │                              │
         ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATA LAYER (Prisma)                        │
├─────────────────────────────────────────────────────────────────┤
│  PostgreSQL Database                                            │
└─────────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animation**: Framer Motion
- **State**: React Context + Zustand
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts

### Backend
- **Runtime**: Next.js Edge/Node
- **API**: Server Actions + Route Handlers
- **ORM**: Prisma
- **Validation**: Zod
- **Auth**: Clerk

### Database
- **Provider**: PostgreSQL (Neon/Supabase)
- **ORM**: Prisma
- **Migrations**: Prisma Migrate

### Infrastructure
- **Deployment**: Vercel
- **CDN**: Vercel Edge
- **Real-time**: Liveblocks (future)
- **AI**: OpenRouter compatible

---

## Project Structure

```
/app
  /(auth)
    /login
    /register
    /forgot-password
  /(dashboard)
    /dashboard
    /exams
    /analytics
    /leaderboard
    /profile
    /settings
  /(exam)
    /test/[id]
  /api
    /webhooks

/components
  /ui              # shadcn primitives
  /features        # feature-specific components
  /layout          # layout components
  /forms           # form components

/lib
  /db.ts           # Prisma client
  /auth.ts         # Auth utilities
  /utils.ts        # General utilities
  /validations.ts  # Zod schemas

/hooks
  /use-auth.ts
  /use-exam.ts
  /use-analytics.ts

/services
  /exam.service.ts
  /user.service.ts
  /analytics.service.ts
  /gamification.service.ts

/types
  /index.ts        # Global types
  /exam.types.ts
  /user.types.ts

/prisma
  /schema.prisma
  /migrations

/public
  /images
  /icons
```

---

## Data Flow Patterns

### Server Component Data Fetching
```typescript
// app/dashboard/page.tsx
async function Dashboard() {
  const data = await getUserStats();
  return <StatsDisplay data={data} />;
}
```

### Client Component with Server Action
```typescript
// actions/submit-answer.ts
'use server'
export async function submitAnswer(data: FormData) {
  // Validate and submit
  return result;
}

// components/exam/answer-form.tsx
'use client'
const submit = useSubmitAnswer(); // Server action hook
```

### Real-time Updates (Future)
```typescript
// Using Liveblocks for collaborative features
const { room } = useRoom();
room.subscribe('others', handleUpdates);
```

---

## Component Hierarchy

```
RootLayout
├── AuthProvider
├── ThemeProvider
└── AppShell
    ├── Header (Logo, Nav, UserMenu)
    ├── Sidebar (Navigation)
    └── MainContent
        ├── PageContent
        └── Footer (optional)
```

---

## Security Architecture

### Authentication
- Clerk for auth management
- JWT tokens with short expiry
- Session-based auth

### API Security
- Server-side validation (Zod)
- Rate limiting on API routes
- CSRF protection

### Data Security
- Password hashing (handled by Clerk)
- Role-based access control
- Input sanitization

---

## Performance Strategy

### Frontend
- Server components by default
- Client components only when needed
- Lazy loading for heavy features
- Image optimization
- Font optimization

### Backend
- Prisma query optimization
- Database indexing
- API response caching
- Edge functions for global latency

### Infrastructure
- Vercel CDN for static assets
- Database connection pooling
- Background jobs for heavy tasks

---

## Scalability Considerations

### Phase 1 (MVP)
- Single database
- Serverless functions
- Basic caching

### Phase 2 (Growth)
- Read replicas
- Redis caching
- CDN for media

### Phase 3 (Scale)
- Microservices architecture
- Message queues
- Advanced caching
- Edge computing

---

## Environment Variables

```
# Database
DATABASE_URL=postgresql://...

# Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# App
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_APP_NAME=

# AI (Future)
OPENROUTER_API_KEY=
```

---

## API Design Patterns

### RESTful Routes
```
GET    /api/users              # List users
POST   /api/users              # Create user
GET    /api/users/[id]         # Get user
PATCH  /api/users/[id]         # Update user
DELETE /api/users/[id]         # Delete user
```

### Server Actions (Preferred)
```typescript
// Create exam
createExam(formData: FormData): Promise<Exam>

// Submit answer
submitAnswer(examId: string, answer: Answer): Promise<Result>

// Update profile
updateProfile(data: ProfileData): Promise<User>
```

### Response Pattern
```typescript
// Success
{ success: true, data: T }

// Error
{ success: false, error: { code: string, message: string } }
```

---

## State Management

### Server State
- React Server Components
- Automatic revalidation
- No client state needed

### Client State
- **Local**: useState, useReducer
- **Global**: Zustand for auth/user state
- **Form**: React Hook Form

### Future State
- Liveblocks for real-time
- TanStack Query for complex caching

---

## Error Handling

### Boundary Strategy
- Error boundaries per feature
- Global error page
- Graceful degradation

### Error Types
- **Validation**: User-friendly messages
- **Network**: Retry logic
- **Auth**: Redirect to login
- **Server**: Log and show generic error

---

## Testing Strategy

### Unit Tests
- Utility functions
- Zod validations
- Business logic

### Integration Tests
- API routes
- Database operations
- Auth flows

### E2E Tests
- Critical user flows
- Exam completion
- Payment flow (future)

---

## Monitoring & Analytics

### Errors
- Error tracking (Sentry)
- Console error monitoring

### Performance
- Vercel Analytics
- Core Web Vitals
- Custom performance marks

### User Analytics
- Page views
- Feature usage
- Conversion tracking

---

## Documentation Strategy

- Inline code comments
- JSDoc for complex functions
- README per module
- API documentation
- Component stories (future)