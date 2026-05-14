# DECISIONS - JEE Mocke Education Platform

## Architecture Decisions

### 1. Server Actions over API Routes
**Decision**: Use Server Actions as primary mutation pattern
**Rationale**:
- Type-safe by default
- Simplified data flow
- Better developer experience
- Automatic revalidation

**Trade-offs**:
- Cannot be called from external clients
- No built-in rate limiting (need custom solution)

### 2. Prisma ORM
**Decision**: Use Prisma with PostgreSQL
**Rationale**:
- Type-safe database access
- Excellent migration tooling
- Good performance
- Strong TypeScript support

**Trade-offs**:
- Some query limitations
- Additional abstraction layer

### 3. Clerk Authentication
**Decision**: Use Clerk for authentication
**Rationale**:
- Complete auth solution
- Good developer experience
- Security handled by experts
- React components included

**Trade-offs**:
- Vendor lock-in
- Cost at scale
- Less customization

### 4. Next.js App Router
**Decision**: Use App Router (Next.js 14+)
**Rationale**:
- Server components by default
- Better performance
- Layout system
- Streaming support

**Trade-offs**:
- Learning curve
- Some patterns differ from Pages Router

### 5. TailwindCSS + shadcn/ui
**Decision**: TailwindCSS with shadcn/ui components
**Rationale**:
- Highly customizable
- Built-in dark mode
- Accessible components
- Great developer experience

**Trade-offs**:
- Class name complexity
- Some bundle size (mitigated by purging)

---

## UI/UX Decisions

### 6. Dark Theme Default
**Decision**: Default to dark theme
**Rationale**:
- Matches modern tech aesthetic
- Reduces eye strain for study sessions
- Premium feel
- Reduces battery on OLED devices

**Trade-offs**:
- Some users prefer light mode
- Print styles need separate handling

### 7. Space Grotesk for Headings
**Decision**: Use Space Grotesk for headings
**Rationale**:
- Unique, modern feel
- Good readability
- Works well with dark theme

**Trade-offs**:
- Not as widely available
- May need font subsetting

### 8. Bottom Navigation Mobile
**Decision**: Use bottom tab bar for mobile navigation
**Rationale**:
- Familiar pattern (Duolingo, Discord)
- Easy thumb reach
- Clear iconography

**Trade-offs**:
- Less screen space for content
- Icon-only by default (needs labels)

---

## Feature Decisions

### 9. Exam Attempts Limit
**Decision**: One attempt per user per exam
**Rationale**:
- Maintains exam integrity
- Creates urgency
- Better analytics

**Trade-offs**:
- Users can't retake for practice
- Need practice mode separately

### 10. Question Bank First
**Decision**: Build question bank before exam creation
**Rationale**:
- Reusable questions
- Easier exam creation
- Better analytics on question difficulty

**Trade-offs**:
- More upfront work
- Need question creation flow

### 11. Real-time Later
**Decision**: Defer real-time features (quiz battles)
**Rationale**:
- Complex to build
- Infrastructure needed
- Can add later

**Trade-offs**:
- Miss initial engagement
- Need to rebuild some parts

### 12. XP System
**Decision**: Implement XP and leveling system
**Rationale**:
- Gamification drives retention
- Clear progression
- Competitive element

**Trade-offs**:
- Balance required
- Can feel grindy if not careful

---

## Technical Decisions

### 13. Zod for Validation
**Decision**: Use Zod for all validation
**Rationale**:
- Type-safe
- Composable
- Great error messages

**Trade-offs**:
- Bundle size
- Some runtime overhead

### 14. React Hook Form
**Decision**: Use React Hook Form for forms
**Rationale**:
- Great performance
- Easy integration with Zod
- Good for complex forms

**Trade-offs**:
- Additional dependency
- Learning curve

### 15. Zustand for State
**Decision**: Use Zustand for client state
**Rationale**:
- Simple API
- Good TypeScript support
- Minimal boilerplate

**Trade-offs**:
- Less feature-rich than Redux
- Global state can be misused

### 16. Recharts for Charts
**Decision**: Use Recharts for analytics
**Rationale**:
- React-native
- Customizable
- Good TypeScript

**Trade-offs**:
- Some bundle size
- Limited chart types

---

## Infrastructure Decisions

### 17. Vercel Deployment
**Decision**: Deploy on Vercel initially
**Rationale**:
- Native Next.js support
- Good performance
- Easy scaling
- Good DX

**Trade-offs**:
- Vendor lock-in
- Cost at scale

### 18. PostgreSQL (Neon)
**Decision**: Use Neon for PostgreSQL
**Rationale**:
- Serverless-friendly
- Good free tier
- Automatic scaling

**Trade-offs**:
- Newer provider
- Some limitations

### 19. Environment Variables
**Decision**: Strict environment variable usage
**Rationale**:
- Security
- Configuration flexibility
- CI/CD support

**Trade-offs**:
- More setup required
- Must document all vars

---

## Future Decisions (Deferred)

### 20. AI Integration
**Decision**: Defer AI until core is stable
**Rationale**:
- Need data first
- Cost considerations
- Can add later

### 21. Payment System
**Decision**: Defer monetization
**Rationale**:
- MVP first
- Need user base
- Stripe ready later

### 22. Real-time Infrastructure
**Decision**: Add Liveblocks later for real-time
**Rationale**:
- Complex setup
- Additional cost
- Can integrate later

---

## Undecided (To Be Determined)

- Email provider (Resend vs alternatives)
- Push notifications (future)
- Mobile app (React Native vs Flutter)
- Video content (future)
- Live classes (future)