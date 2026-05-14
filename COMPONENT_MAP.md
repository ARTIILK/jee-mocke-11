# COMPONENT MAP - JEE Mocke Education Platform

## Component Architecture

```
src/
├── app/                     # Next.js App Router pages
├── components/
│   ├── ui/                  # Base UI components (shadcn)
│   ├── features/            # Feature-specific components
│   ├── layout/              # Layout components
│   └── forms/               # Form components
├── lib/                     # Utilities and configurations
├── hooks/                   # Custom React hooks
├── services/                # Business logic
└── types/                   # TypeScript definitions
```

---

## UI Layer (shadcn/ui base)

### Core Components
| Component | Description | Usage |
|-----------|-------------|-------|
| Button | Primary action button | Forms, CTAs |
| Input | Text input field | Forms |
| Textarea | Multi-line text | Bio, descriptions |
| Select | Dropdown selection | Filters, forms |
| Checkbox | Binary selection | Multiple choice |
| Radio | Single selection | Options |
| Switch | Toggle on/off | Settings |
| Card | Content container | Display items |
| Badge | Label/tag | Categories, status |
| Avatar | User image | Profiles |
| AvatarGroup | Multiple avatars | Team, followers |
| Progress | Progress indicator | Completion |
| Skeleton | Loading placeholder | Loading states |
| Toast | Notification | Feedback |
| Dialog | Modal | Confirmations |
| Sheet | Side drawer | Mobile nav |
| Table | Data display | Leaderboards |
| Tabs | Content switcher | Sections |
| Accordion | Collapsible content | FAQ, details |
| Tooltip | Hover info | Help text |

### Extended Components
| Component | Description | Usage |
|-----------|-------------|-------|
| Rating | Star rating | Reviews |
| Timer | Countdown | Exam timer |
| Counter | Number input | Quantities |
| Chip | Removable tag | Filters |
| Timeline | Event sequence | Progress |
| StatCard | Metric display | Dashboard |
| Highlight | Text highlight | Search results |

---

## Layout Components

### Shell Components
```typescript
// components/layout/app-shell.tsx
<AppShell>
  <Sidebar />
  <Header />
  <MainContent />
</AppShell>

// components/layout/navbar.tsx
<Navbar
  logo={<Logo />}
  navItems={[...]}
  actions={<UserMenu />}
/>

// components/layout/sidebar.tsx
<Sidebar
  items={navItems}
  collapsed={isCollapsed}
  onToggle={toggleSidebar}
/>
```

### Page Layouts
| Layout | Use Case |
|--------|----------|
| DashboardLayout | Main app pages |
| AuthLayout | Login, register |
| ExamLayout | Test-taking interface |
| ProfileLayout | Public profiles |
| BlankLayout | API pages |

---

## Feature Components

### Authentication
```
components/features/auth/
├── login-form.tsx
├── register-form.tsx
├── password-reset.tsx
├── auth-provider.tsx        # Context provider
└── user-menu.tsx            # Header user dropdown
```

### Dashboard
```
components/features/dashboard/
├── stats-grid.tsx           # Quick stats
├── recent-activity.tsx     # Activity feed
├── streak-card.tsx         # Current streak
├── daily-goals.tsx         # Today's tasks
├── quick-start.tsx         # Start exam CTA
├── progress-overview.tsx   # Subject progress
└── recommended-exams.tsx   # Suggested tests
```

### Exam Engine
```
components/features/exam/
├── exam-card.tsx           # Exam list item
├── exam-timer.tsx         # Countdown timer
├── question-palette.tsx   # Question navigator
├── question-view.tsx       # Single question
├── answer-option.tsx       # Option button
├── exam-navigation.tsx    # Prev/Next/Submit
├── exam-progress.tsx      # Progress bar
├── exam-header.tsx        # Exam title, timer
├── exam-sidebar.tsx       # Question palette
├── result-summary.tsx     # Score breakdown
├── result-detail.tsx      # Question review
└── exam-instructions.tsx  # Pre-exam rules
```

### Questions
```
components/features/questions/
├── question-list.tsx      # Question grid/list
├── question-card.tsx     # Single question preview
├── question-form.tsx      # Create/Edit question
├── question-filter.tsx    # Filter controls
├── question-tag.tsx       # Tag component
└── question-explanation.tsx # Explanation modal
```

### Analytics
```
components/features/analytics/
├── performance-chart.tsx  # Line/bar chart
├── subject-breakdown.tsx # Pie chart
├── weak-topics.tsx       # Problem areas
├── progress-timeline.tsx # Historical data
├── stats-card.tsx        # Metric card
├── leaderboard-table.tsx # Rankings
├── comparison-chart.tsx  # vs others
└── export-button.tsx     # Download data
```

### Gamification
```
components/features/gamification/
├── xp-bar.tsx             # Progress to next level
├── streak-counter.tsx    # Current streak
├── achievement-badge.tsx # Badge display
├── achievement-card.tsx  # Unlock notification
├── level-indicator.tsx   # Current level
├── reward-unlocked.tsx   # Celebration modal
├── daily-challenge.tsx   # Today's challenge
├── challenge-progress.tsx # Challenge status
└── leaderboard-row.tsx  # Rank entry
```

### Social
```
components/features/social/
├── profile-card.tsx      # User preview
├── follow-button.tsx     # Follow/Unfollow
├── follower-list.tsx    # Followers display
├── following-list.tsx   # Following display
├── activity-feed.tsx    # Recent actions
├── activity-item.tsx    # Single activity
├── user-avatar.tsx      # Avatar with status
├── community-highlight.tsx # Featured users
└── share-button.tsx     # Share achievement
```

### Notes & Tasks
```
components/features/notes/
├── notes-list.tsx        # Notes overview
├── note-card.tsx         # Individual note
├── note-editor.tsx      # Rich text editor
├── task-list.tsx        # Homework list
├── task-item.tsx        # Individual task
├── task-checkbox.tsx    # Complete toggle
├── calendar-view.tsx    # Schedule view
└── deadline-alert.tsx  # Upcoming due
```

---

## Form Components

```
components/forms/
├── login-form.tsx
├── register-form.tsx
├── profile-form.tsx
├── exam-create-form.tsx
├── question-create-form.tsx
├── settings-form.tsx
├── filter-form.tsx
└── search-form.tsx
```

---

## Reusable Feature Composables

### Exam Flow
```typescript
// hooks/use-exam.ts
const {
  currentQuestion,
  selectedAnswer,
  submitAnswer,
  nextQuestion,
  prevQuestion,
  timeRemaining,
  isSubmitting
} = useExam(examId)
```

### Analytics
```typescript
// hooks/use-analytics.ts
const {
  stats,
  isLoading,
  refresh,
  exportData
} = useUserAnalytics(userId)
```

### Gamification
```typescript
// hooks/use-gamification.ts
const {
  streak,
  xp,
  level,
  achievements,
  checkNewAchievements
} = useGamification(userId)
```

---

## Component Props Patterns

### Variants
```typescript
// Button variants
<Button variant="default" />    // Primary
<Button variant="secondary" />  // Secondary
<Button variant="outline" />    // Outlined
<Button variant="ghost" />      // No background
<Button variant="destructive" /> // Danger
<Button variant="link" />       // Text link
```

### Sizes
```typescript
<Button size="sm" />   // Small
<Button size="default" /> // Medium
<Button size="lg" />   // Large
<Button size="icon" /> // Icon only
```

### States
```typescript
<Button disabled />
<Button loading />
<Button variant="outline" />
```

---

## Responsive Behavior

### Mobile Components
- Sheet for navigation (sidebar)
- Bottom tabs for main nav
- Full-width cards
- Swipeable carousels

### Desktop Components
- Sidebar navigation
- Multi-column grids
- Hover tooltips
- Keyboard shortcuts

---

## Animation Components

```typescript
// Framer Motion variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}
```

### Animated Components
| Component | Animation |
|-----------|-----------|
| PageEnter | Fade + slide up |
| CardHover | Scale 1.02 + shadow |
| ButtonPress | Scale 0.98 |
| ToastEnter | Slide from right |
| ModalEnter | Scale + fade |
| ListItem | Stagger reveal |
| ScoreCount | Number count up |
| StreakPulse | Glow pulse |

---

## Component Testing Checklist

- [ ] Renders correctly in all states
- [ ] Keyboard navigation works
- [ ] Focus management correct
- [ ] Responsive at all breakpoints
- [ ] Loading states show skeleton
- [ ] Error states display message
- [ ] Empty states show placeholder
- [ ] Animations respect reduced-motion
- [ ] Colors meet contrast requirements
- [ ] Works with screen readers