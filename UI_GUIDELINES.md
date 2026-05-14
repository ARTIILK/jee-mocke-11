# UI GUIDELINES - JEE Mocke Education Platform

## Design Philosophy

**Core aesthetic**: Modern, premium, futuristic - like a top-tier startup product.
**Inspiration**: Duolingo (engagement), Chess.com (competitive feel), Discord (community), Notion (clean content), Testbook (exam utility)

---

## Color System

### Primary Palette
```css
/* Primary - Brand */
--primary: #6366F1          /* Indigo - main brand color */
--primary-foreground: #FFFFFF

/* Primary variants */
--primary-light: #818CF8     /* Light indigo */
--primary-dark: #4F46E5      /* Dark indigo */

/* Secondary */
--secondary: #10B981         /* Emerald - success/growth */
--secondary-foreground: #FFFFFF

/* Accent */
--accent: #F59E0B            /* Amber - highlights/streaks */
--accent-foreground: #000000
```

### Semantic Colors
```css
/* Status */
--success: #10B981           /* Green */
--warning: #F59E0B           /* Amber */
--error: #EF4444             /* Red */
--info: #3B82F6             /* Blue */

/* Backgrounds */
--background: #0A0A0B        /* Near black */
--background-subtle: #121214 /* Slightly lighter */
--foreground: #FAFAFA         /* Near white */
--foreground-muted: #A1A1AA  /* Muted text */

/* Surface */
--card: #18181B              /* Dark card */
--card-hover: #1F1F23        /* Card hover state */
--border: #27272A            /* Subtle borders */
--border-light: #3F3F46      /* Lighter borders */

/* Exam specific */
--correct: #22C55E           /* Green for correct */
--incorrect: #EF4444         /* Red for incorrect */
--neutral: #6B7280           /* Gray for unanswered */
```

### Color Usage
- Primary actions: `--primary`
- Destructive actions: `--error`
- Success states: `--success`
- Warnings: `--warning`
- Info: `--info`
- Background: Dark theme default
- Text: Light by default

---

## Typography

### Font Family
```css
/* Headings */
--font-heading: 'Space Grotesk', system-ui, sans-serif

/* Body */
--font-body: 'Inter', system-ui, sans-serif

/* Monospace (code/numbers) */
--font-mono: 'JetBrains Mono', monospace

/* Premium accent (achievements, badges) */
--font-display: 'Clash Display', system-ui, sans-serif
```

### Font Sizes
```css
/* Scale - based on 16px base */
--text-xs: 0.75rem      /* 12px - labels */
--text-sm: 0.875rem     /* 14px - secondary */
--text-base: 1rem       /* 16px - body */
--text-lg: 1.125rem    /* 18px - emphasis */
--text-xl: 1.25rem     /* 20px - h4 */
--text-2xl: 1.5rem     /* 24px - h3 */
--text-3xl: 1.875rem   /* 30px - h2 */
--text-4xl: 2.25rem    /* 36px - h1 */
--text-5xl: 3rem       /* 48px - hero */
```

### Font Weights
```css
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

---

## Spacing System

### Base Unit
```css
--space-1: 0.25rem   /* 4px */
--space-2: 0.5rem    /* 8px */
--space-3: 0.75rem  /* 12px */
--space-4: 1rem     /* 16px */
--space-5: 1.25rem  /* 20px */
--space-6: 1.5rem   /* 24px */
--space-8: 2rem     /* 32px */
--space-10: 2.5rem  /* 40px */
--space-12: 3rem    /* 48px */
--space-16: 4rem    /* 64px */
```

### Usage
- Component padding: `--space-3` to `--space-4`
- Section margins: `--space-6` to `--space-8`
- Card padding: `--space-4` to `--space-6`
- Page padding: `--space-4` mobile, `--space-8` desktop

---

## Border Radius

```css
--radius-sm: 0.25rem     /* 4px - buttons, inputs */
--radius-md: 0.5rem      /* 8px - cards */
--radius-lg: 0.75rem    /* 12px - modals */
--radius-xl: 1rem       /* 16px - large cards */
--radius-2xl: 1.5rem    /* 24px - special */
--radius-full: 9999px   /* Pills, avatars */
```

---

## Shadows

```css
/* Elevation */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
--shadow-glow: 0 0 20px rgb(99 102 241 / 0.3)  /* Primary glow effect */
```

---

## Animations

### Duration
```css
--duration-75: 75ms
--duration-100: 100ms
--duration-150: 150ms
--duration-200: 200ms
--duration-300: 300ms
--duration-500: 500ms
--duration-700: 700ms
--duration-1000: 1000ms
```

### Easing
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1)
--ease-out: cubic-bezier(0, 0, 0.2, 1)
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
--ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275)  /* Bouncy */
```

### Common Animations
```css
/* Fade in */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Slide up */
@keyframes slideUp {
  from { transform: translateY(10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Pulse (for streaks/achievements) */
@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Shimmer (loading) */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* Glow pulse */
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgb(99 102 241 / 0.3); }
  50% { box-shadow: 0 0 30px rgb(99 102 241 / 0.5); }
}
```

---

## Layout Guidelines

### Breakpoints
```css
--breakpoint-sm: 640px   /* Mobile landscape */
--breakpoint-md: 768px   /* Tablet */
--breakpoint-lg: 1024px  /* Desktop */
--breakpoint-xl: 1280px  /* Large desktop */
--breakpoint-2xl: 1536px /* Extra large */
```

### Container
```css
--container-sm: 640px
--container-md: 768px
--container-lg: 1024px
--container-xl: 1280px
--container-2xl: 1400px
```

### Max Content Width
- Text content: `65ch` max for readability
- Cards: Fluid, max 400px per card in grid
- Exam interface: Full width, max 900px centered

---

## Component Standards

### Buttons
```css
/* Primary */
--button-primary-bg: var(--primary)
--button-primary-hover: var(--primary-dark)
--button-primary-radius: var(--radius-md)

/* Secondary */
--button-secondary-bg: var(--card)
--button-secondary-border: var(--border)

/* Sizes */
--button-sm-height: 32px
--button-md-height: 40px
--button-lg-height: 48px
```

### Cards
```css
--card-bg: var(--card)
--card-border: var(--border)
--card-radius: var(--radius-lg)
--card-padding: var(--space-4)
--card-hover: var(--card-hover)
```

### Inputs
```css
--input-bg: var(--background-subtle)
--input-border: var(--border)
--input-focus: var(--primary)
--input-radius: var(--radius-md)
--input-height: 40px
```

### Badges
```css
--badge-radius: var(--radius-full)
--badge-padding: 2px 8px
--badge-font-size: var(--text-xs)
```

---

## Interaction Patterns

### Hover States
- Default: No change
- Hover: Subtle background shift, slight scale (1.02)
- Active: Slight press effect (scale 0.98)
- Duration: 150ms

### Focus States
- Ring: 2px primary color with 2px offset
- Visible on keyboard navigation
- Remove on mouse click

### Loading States
- Skeleton shimmer for content
- Spinner for actions
- Disabled state with reduced opacity

### Transitions
- Page transitions: 300ms fade + slide
- Component transitions: 200ms ease-out
- Modal transitions: 300ms spring
- Number counting: 1000ms duration

---

## Responsive Behavior

### Mobile First
1. Design for mobile (320px+)
2. Enhance for tablet (768px+)
3. Optimize for desktop (1024px+)

### Navigation
- Mobile: Bottom tab bar
- Tablet: Side rail
- Desktop: Full sidebar

### Content
- Mobile: Single column
- Tablet: 2 columns
- Desktop: 3-4 columns or content + sidebar

---

## Accessibility

### Requirements
- WCAG 2.1 AA compliance
- Color contrast ratio 4.5:1 minimum
- Focus indicators visible
- Keyboard navigation complete
- Screen reader compatible
- Reduced motion support

### Implementation
- `prefers-reduced-motion` media query
- `aria-label` on icon buttons
- `role` attributes for custom components
- Semantic HTML elements

---

## Iconography

### Style
- Line icons (1.5px stroke)
- Rounded corners
- Consistent 24px size (scales: 16px, 20px, 24px, 32px)

### Library
- Lucide React (primary)
- Custom icons for brand elements

---

## Image Guidelines

### Avatars
- Default: Gradient placeholder with initials
- Sizes: 24px, 32px, 48px, 64px, 96px, 128px
- Border radius: full

### Photos/Graphics
- Aspect ratios: 16:9, 4:3, 1:1
- Lazy loading with blur placeholder
- WebP preferred, fallback to PNG/JPG

### Icons in Images
- Min 16x16px
- Max 48x48px unless decorative

---

## Content Spacing

### Text Content
- Paragraph spacing: `--space-4`
- Heading spacing: `--space-6` above, `--space-3` below
- List spacing: `--space-2` between items

### Card Content
- Title: `--space-2` margin-bottom
- Description: `--space-3` margin-bottom
- Actions: `--space-4` margin-top

### Page Content
- Section spacing: `--space-8` to `--space-12`
- Page padding: `--space-4` to `--space-8`

---

## Dark Theme Specifications

### Background Levels
- Base: `--background` (#0A0A0B)
- Elevated: `--card` (#18181B)
- Overlay: rgba(0, 0, 0, 0.8)

### Surface Treatment
- Subtle gradient overlay on cards
- Soft inner shadow for depth
- Border glow on hover

### Text Hierarchy
- Primary: `--foreground` (#FAFAFA)
- Secondary: `--foreground-muted` (#A1A1AA)
- Accent: `--primary` (#6366F1)

---

## Utility Classes

### Frequently Used
```css
/* Layout */
.flex, .grid, .absolute, .relative, .sticky

/* Spacing */
.p-4, .px-4, .py-2, .gap-4, .space-y-4

/* Typography */
.text-sm, .font-medium, .text-primary

/* Colors */
.bg-card, .text-muted, .border-border

/* Effects */
.rounded-lg, .shadow-md, .transition
```

---

## Performance

### CSS
- Purge unused styles (Tailwind)
- Use CSS variables for theming
- Avoid deep nesting

### Images
- Next.js Image component
- Lazy loading
- Proper sizing

### Fonts
- Self-hosted or Google Fonts
- Subset for performance
- Preload critical weights