# SECURITY - JEE Mocke Education Platform

## Security Principles

1. **Defense in Depth**: Multiple layers of security
2. **Least Privilege**: Minimal permissions needed
3. **Fail Secure**: Default to secure on errors
4. **Secure by Default**: Safe defaults, opt-in for risky
5. **Audit Everything**: Log security events

---

## Authentication Security

### Clerk Integration
- Managed authentication service
- Strong password policies enforced
- MFA support available
- Session management handled
- Token rotation

### Session Security
```typescript
// Cookie configuration
cookies.set('session', token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 7  // 7 days
})
```

### Protected Routes
```typescript
// middleware.ts
export default clerkMiddleware((auth, req) => {
  const isPublicRoute = publicRoutes.includes(req.nextUrl.pathname)
  if (!isPublicRoute) auth().protect()
})
```

---

## Authorization

### Role-Based Access Control (RBAC)
```typescript
// roles.ts
enum Role {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

// Usage in Server Actions
async function createExam(data: CreateExamInput) {
  const session = await auth()
  if (!session) throw new Error('Unauthorized')

  const user = await getUser(session.userId)
  if (user.role !== 'ADMIN' && user.role !== 'TEACHER') {
    throw new Error('Forbidden')
  }
}
```

### Permission Matrix
| Action | Student | Teacher | Admin |
|--------|---------|---------|-------|
| Take exams | ✓ | ✓ | ✓ |
| Create exams | ✗ | ✓ | ✓ |
| View all analytics | ✗ | ✓ | ✓ |
| Manage users | ✗ | ✗ | ✓ |
| Delete content | ✗ | ✗ | ✓ |

---

## Input Validation

### Zod Schema Validation
```typescript
// All inputs validated server-side
const createExamSchema = z.object({
  title: z.string().min(3).max(100),
  duration: z.number().int().min(5).max(180),
  totalQuestions: z.number().int().min(1).max(200),
  subjectId: z.string().cuid(),
  difficulty: z.enum(['EASY', 'MEDIUM', 'HARD']).optional()
})

// Server action
export async function createExam(data: CreateExamInput) {
  const validated = createExamSchema.parse(data)
  // Process...
}
```

### Sanitization
```typescript
// Prevent XSS - content is stored as-is but escaped on render
// React auto-escapes by default
// For rich text, use DOMPurify
import DOMPurify from 'isomorphic-dompurify'

const sanitized = DOMPurify.sanitize(dirtyHTML)
```

---

## Database Security

### Prisma Parameterized Queries
```typescript
// Prisma uses parameterized queries by default
const user = await prisma.user.findUnique({
  where: { id: userId }  // Safe from SQL injection
})
```

### Sensitive Data
```typescript
// Never store sensitive data in plain text
// Passwords handled by Clerk
// Use encrypted fields for sensitive user data
model User {
  // Sensitive fields marked
  // Use encryption for any PII
}
```

### Database Connections
```typescript
// Use connection pooling
// Rotate credentials regularly
// Use least privilege database user
```

---

## API Security

### Rate Limiting
```typescript
// Basic rate limiting for Server Actions
// Vercel built-in rate limiting
// Future: Upstash Redis for custom limits
```

### CORS Configuration
```typescript
// api/routes.ts - API routes only for internal use
// Server Actions called from client within same app
// No external API exposure initially
```

### CSRF Protection
```typescript
// Server Actions include CSRF by default
// Use same-site cookies
```

---

## Frontend Security

### XSS Prevention
- React auto-escapes content
- No dangerouslySetInnerHTML without sanitization
- Content Security Policy headers

### Sensitive Data in Frontend
```typescript
// Never expose secrets in client-side code
// Use environment variables only with NEXT_PUBLIC_ prefix
// Server-side data fetching for sensitive data
```

### Secure Headers
```typescript
// next.config.js
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' }
      ]
    }
  ]
}
```

---

## Data Protection

### Personal Data
```typescript
// PII handling
- Email: Required for auth, visible to user
- Name: User-controlled visibility
- Profile: User-controlled, public by default
- Analytics: Aggregate only, no PII

// GDPR compliance
- Data export capability
- Account deletion
- Privacy policy
```

### Data Retention
- Exam attempts: Permanent for analytics
- Activity logs: 1 year retention
- Session data: 30 days
- Logs: 90 days

---

## Infrastructure Security

### Environment Variables
```
# Required secrets - NEVER commit
DATABASE_URL=postgresql://...
CLERK_SECRET_KEY=...
CLERK_WEBHOOK_SECRET=...

# Public variables - safe to commit
NEXT_PUBLIC_APP_URL=...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
```

### Secrets Management
- Use Vercel environment variables
- Rotate keys periodically
- Never commit secrets to git

### Deployment Security
- Vercel deployment protection
- Branch protection (production)
- Deployment previews for testing

---

## Exam Security (Future)

### Anti-Cheating Measures
- Browser fingerprinting (future)
- Tab switch detection (future)
- Proctoring integration (future)
- Time-based answer patterns
- Question randomization

### Content Security
- Question content not cached long-term
- Exam integrity checks
- IP-based rate limiting for attempts

---

## Monitoring & Logging

### Security Events to Log
```typescript
// Log these security events
- Failed login attempts
- Permission denied errors
- Suspicious patterns
- Rate limit triggers
- Unusual activity
```

### Error Handling
```typescript
// Don't expose internal details to users
catch (error) {
  console.error('Internal error', error)  // Log internally
  return { error: 'Something went wrong' }  // Generic message
}
```

---

## Compliance

### Data Privacy
- Privacy policy required
- Terms of service required
- Cookie consent (future)
- Age verification (future for younger users)

### Accessibility
- WCAG 2.1 AA compliance
- Screen reader compatible
- Keyboard navigable

---

## Security Checklist

### Development
- [ ] All inputs validated with Zod
- [ ] No sensitive data in client code
- [ ] Use parameterized queries (Prisma)
- [ ] Proper error handling
- [ ] Environment variables properly configured

### Production
- [ ] HTTPS only
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Logging configured
- [ ] Error monitoring (Sentry)
- [ ] Regular dependency updates

### Future
- [ ] Penetration testing
- [ ] Security audit
- [ ] GDPR compliance
- [ ] Data export capability
- [ ] Account deletion flow

---

## Incident Response

### If Security Breach
1. Contain the breach
2. Assess impact
3. Notify affected users
4. Fix vulnerability
5. Document lessons learned
6. Report if required

### Key Contacts
- Admin: Full access to investigate
- Security team: (future)
- Legal: For data breaches

---

## Dependencies Security

### Regular Audits
```bash
# Run security audit
npm audit
npm audit fix

# Check for vulnerabilities
npx snyk test
```

### Dependency Updates
- Weekly dependency reviews
- Security patches prioritized
- Minimal dependencies