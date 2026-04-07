# DESIGN.md
## SocialPilot Lite — Design System & Screen Specifications

> **Reference Aesthetic:** Sociafy SaaS Landing Page (Orbix Studio)
> Warm peach/blush gradient backgrounds · Serif italic display headings · Glassmorphism cards · Pill navigation · Dark rounded CTAs

---

## 1. Design Philosophy

SocialPilot Lite is a **solo builder's command centre** — it should feel powerful yet approachable, like a premium indie SaaS product. The design language borrows from the Sociafy reference: warm gradient atmospheres, bold mixed-type headlines, and clean card-based layouts that communicate trust and modernity without corporate coldness.

**Three words:** Warm · Focused · Autonomous

---

## 2. Color Palette

### Primary Gradient Background
The signature look — a warm, dreamy gradient that shifts across all hero and page backgrounds.

| Token | Hex | Role |
|---|---|---|
| `--bg-gradient-start` | `#FDDEC8` | Warm peach (top-left) |
| `--bg-gradient-mid` | `#F5C6D0` | Rose blush (centre) |
| `--bg-gradient-end` | `#E8D5F0` | Soft lavender (bottom-right) |
| `--bg-white-card` | `#FFFFFF` | Card / panel surface |
| `--bg-dark` | `#0F0F0F` | Dark navbar, dark modals |

```css
background: linear-gradient(135deg, #FDDEC8 0%, #F5C6D0 45%, #E8D5F0 100%);
```

### Brand & Action Colors
| Token | Hex | Role |
|---|---|---|
| `--primary` | `#FF6B8A` | Primary CTA, active states, badges |
| `--primary-gradient` | `linear-gradient(90deg, #FF6B8A, #FF8E53)` | CTA buttons |
| `--accent-orange` | `#FF8E53` | Secondary accent, warm highlights |
| `--accent-pink-light` | `#FFD6E0` | Tag backgrounds, soft badges |

### Neutral & Text
| Token | Hex | Role |
|---|---|---|
| `--text-primary` | `#0F0F0F` | Headings, body |
| `--text-secondary` | `#6B6B6B` | Subtitles, descriptions |
| `--text-muted` | `#A0A0A0` | Timestamps, meta text |
| `--border` | `rgba(0,0,0,0.08)` | Card borders |
| `--border-light` | `rgba(255,255,255,0.6)` | Glassmorphism borders |

### Status Colors (Post Queue)
| Token | Hex | Role |
|---|---|---|
| `--status-pending` | `#F59E0B` | pending_review |
| `--status-approved` | `#10B981` | approved |
| `--status-posted` | `#6366F1` | posted |
| `--status-failed` | `#EF4444` | failed |
| `--status-queued` | `#3B82F6` | queued/posting |

### Platform Brand Colors
| Token | Hex | Role |
|---|---|---|
| `--platform-twitter` | `#000000` | Twitter/X badge |
| `--platform-threads` | `#1C1C1C` | Threads badge |

---

## 3. Typography

Directly inspired by the Sociafy reference: **serif italic display type** paired with clean sans-serif body text creates the premium editorial feel.

### Font Stack
```css
/* Display / Hero Headlines */
font-family: 'Playfair Display', Georgia, serif;

/* UI / Body / Labels */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Type Scale
| Role | Font | Size | Weight | Style | Line Height |
|---|---|---|---|---|---|
| `hero-display` | Playfair Display | 56–72px | 700 | Italic | 1.1 |
| `section-heading` | Playfair Display | 36–48px | 700 | Italic | 1.2 |
| `card-title` | Inter | 20px | 600 | Normal | 1.3 |
| `body-lg` | Inter | 16px | 400 | Normal | 1.6 |
| `body-sm` | Inter | 14px | 400 | Normal | 1.5 |
| `label` | Inter | 12px | 500 | Uppercase | 1.4 |
| `mono` | JetBrains Mono | 13px | 400 | Normal | 1.5 |

### Mixed Headline Pattern (Sociafy Style)
```
"Smart Platform for"          ← Inter Bold, normal weight, #0F0F0F
"Social Media Growth"         ← Playfair Display, italic, #0F0F0F
```

---

## 4. Spacing & Layout

### Grid
- **Container max-width:** 1200px
- **Gutter:** 24px (desktop), 16px (mobile)
- **Columns:** 12-column grid
- **Sidebar width:** 260px (dashboard)
- **Content area:** calc(100% - 260px - 48px)

### Spacing Scale
```
4px · 8px · 12px · 16px · 20px · 24px · 32px · 40px · 48px · 64px · 96px
```

### Border Radius
| Element | Radius |
|---|---|
| Cards / Panels | `16px` |
| Buttons (pill) | `100px` |
| Buttons (standard) | `10px` |
| Input fields | `10px` |
| Badges / Tags | `100px` |
| Avatar | `50%` |
| Feature icons | `14px` |

---

## 5. Component Library

### 5.1 Navigation Bar (Landing)
```
─────────────────────────────────────────────────────────────
  🔁 SocialPilot Lite    [Home ▾] [Features] [Pricing]    [Login] [Sign Up ●]
─────────────────────────────────────────────────────────────
```
- Background: `rgba(255,255,255,0.85)` with `backdrop-filter: blur(12px)`
- Pill container around nav links: `background: rgba(0,0,0,0.05)`, `border-radius: 100px`
- Active tab: white pill with shadow
- **Login:** ghost button, `#0F0F0F` text
- **Sign Up:** filled dark pill, `background: #0F0F0F`, white text

### 5.2 Sidebar Navigation (Dashboard)
```
┌──────────────┐
│ 🔁 SPLite    │
├──────────────┤
│ MAIN MENU    │
│ ⊞ Dashboard  │← active: pink-left-border + pink bg tint
│ 📋 Queue     │
│ 📅 Schedule  │
│ 👤 Profile   │
│ 🧩 Extension │
│ 🕐 History   │
├──────────────┤
│ ⚙ Settings  │
│ 👋 Logout    │
└──────────────┘
```
- Background: `#FFFFFF`
- Active item: `border-left: 3px solid #FF6B8A`, `background: #FFF0F3`
- Section labels: uppercase, `--label` size, `--text-muted`

### 5.3 Buttons
```css
/* Primary CTA — gradient pill */
.btn-primary {
  background: linear-gradient(90deg, #FF6B8A, #FF8E53);
  color: white;
  border-radius: 100px;
  padding: 12px 28px;
  font: 600 15px/1 Inter;
  box-shadow: 0 4px 16px rgba(255, 107, 138, 0.35);
}

/* Dark CTA — Sign Up style */
.btn-dark {
  background: #0F0F0F;
  color: white;
  border-radius: 100px;
  padding: 12px 28px;
}

/* Secondary — ghost */
.btn-ghost {
  background: transparent;
  color: #0F0F0F;
  border: 1.5px solid rgba(0,0,0,0.15);
  border-radius: 10px;
}

/* Danger */
.btn-danger {
  background: #FEE2E2;
  color: #EF4444;
  border-radius: 8px;
}
```

### 5.4 Cards
```css
/* Standard Card */
.card {
  background: #FFFFFF;
  border-radius: 16px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  padding: 24px;
}

/* Glassmorphism Card (hero area) */
.card-glass {
  background: rgba(255,255,255,0.70);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.6);
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
}

/* Dark Card (stats, extension popup) */
.card-dark {
  background: #0F0F0F;
  border-radius: 16px;
  color: white;
}
```

### 5.5 Feature Icon Block (Sociafy List Style)
```
┌─────────────────────────────────────────────────────────┐
│  Left border: 1px solid rgba(0,0,0,0.08)                │
│                                                         │
│  [Icon Box 48px×48px, rounded-14, gradient bg]          │
│  Feature Title — Inter 600 18px                         │
│  Description — Inter 400 14px #6B6B6B                   │
└─────────────────────────────────────────────────────────┘
```
- Icon box uses gradient: `linear-gradient(135deg, #FF6B8A22, #FF8E5322)` with `#FF6B8A` icon color
- Feature rows separated by bottom border `1px solid rgba(0,0,0,0.06)`
- No bullet points — icon-first row layout

### 5.6 Post Card (Review Queue)
```
┌─────────────────────────────────────────────────────────┐
│  [X] Twitter   ●pending_review          📅 Apr 7, 5:00PM │
│  ─────────────────────────────────────────────────────  │
│  Just shipped our AI scheduler — it automatically       │
│  generates trend-aware tweets while you sleep. Here's   │
│  what happened after 7 days... 🧵 #buildinpublic        │
│  ─────────────────────────────────────────────────────  │
│  [||||||||||||||||||||||||||||     ] 210/280   ✅ safe   │
│                                                         │
│  [Edit]  [Approve ✓]  [↻ Regen]  [Post Now]  [🗑]       │
└─────────────────────────────────────────────────────────┘
```
- Character bar: green `<80%`, amber `80-95%`, red `>95%`
- Platform badge: pill tag `background: #0F0F0F`, white text, platform icon
- Status pill color matches status token above

### 5.7 Stats Bar (Dashboard Top)
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  Posts Today │  │  This Week   │  │ Pending Rev. │  │  Extension   │
│  12          │  │  47          │  │  3           │  │  ● Connected │
│  ↑ +3 today  │  │  ↑ +8 vs WoW│  │  needs attn  │  │  2 platforms │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```
- White cards, subtle left border accent in platform/status color
- Number: Inter 700 28px
- Label: Inter 400 13px `--text-muted`

### 5.8 Input Fields
```css
.input {
  background: #F8F8F8;
  border: 1.5px solid rgba(0,0,0,0.1);
  border-radius: 10px;
  padding: 12px 16px;
  font: 400 15px/1.5 Inter;
  color: #0F0F0F;
  transition: border-color 0.2s;
}
.input:focus {
  border-color: #FF6B8A;
  outline: none;
  box-shadow: 0 0 0 3px rgba(255,107,138,0.12);
}
```

### 5.9 Toggle Switch
```
OFF: [●___] gray background
ON:  [___●] gradient: #FF6B8A → #FF8E53
```
- Width: 44px, Height: 24px, knob 20px

### 5.10 Badge / Tag Pill
```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 100px;
  font: 500 12px/1 Inter;
}
.badge-twitter { background: #0F0F0F; color: #fff; }
.badge-threads { background: #1C1C1C; color: #fff; }
.badge-pending { background: #FEF3C7; color: #D97706; }
.badge-approved { background: #D1FAE5; color: #059669; }
.badge-posted { background: #EEF2FF; color: #4F46E5; }
.badge-failed { background: #FEE2E2; color: #DC2626; }
```

---

## 6. Screen Specifications

### Screen 1: Landing / Marketing Page

**Layout:** Full-width, single-column hero with sidebar feature list

```
┌─────────────────────────────────────────────────────────────┐
│  NAV: Logo + pill nav + Login + Sign Up dark pill           │
├──────────────────────────┬──────────────────────────────────┤
│  PROFILE CARD (glass)    │  Smart Platform for              │
│  ┌────────────────────┐  │  Social Media Growth             │
│  │  [Avatar image]    │  │  (Playfair italic)               │
│  │  ♡  💬  ✈          │  │                                  │
│  │  User Name ✓       │  │  Track performance, analyze...   │
│  │  📍 Location       │  │                                  │
│  │  [Content][Campaign│  │  ─────────────────────────────   │
│  │  [Analytics]       │  │  🔴 Performance Analytics        │
│  └────────────────────┘  │     Track followers, reach...    │
│                          │  ─────────────────────────────   │
│                          │  👥 Audience Insights            │
│                          │     Understand demographics...   │
│                          │  ─────────────────────────────   │
│                          │  📅 Smart Scheduling             │
│                          │     Publish posts at the best... │
│                          │  ─────────────────────────────   │
│                          │  🔗 Multi-Platform Integration   │
│                          │     Connect Twitter, Threads...  │
└──────────────────────────┴──────────────────────────────────┘
```

**Hero Stitch Prompt:**
> Warm social media SaaS landing page. Gradient background from peach to rose to lavender. Left side: glassmorphism profile card with circular avatar photo, social action icons (heart, chat, send), verified username with blue check, location tag, and three rounded dark action pills (Content, Campaign, Analytics). Right side: mixed serif/sans headline "Smart Platform for" in bold Inter then "Social Media Growth" in large Playfair Display italic. Below: vertical feature list with icon boxes and descriptions separated by thin dividers. Navigation: white glassmorphism top bar with pill-grouped nav links, ghost login button, dark pill sign up button.

---

### Screen 2: Dashboard Home

**Layout:** Sidebar + main content area

**Stitch Prompt:**
> SaaS dashboard with white sidebar navigation on the left (260px wide). Sidebar has logo at top, section label "MAIN MENU", icon+text nav items with pink active state (left border accent). Main content area has gradient background (peach to lavender). Top row: 4 white stat cards showing Posts Today, This Week, Pending Review, Extension Status with large bold numbers. Below: "Upcoming Posts" section — horizontal timeline or card list showing next 3-5 scheduled posts as white rounded cards with platform badge, post preview text, scheduled time, and status pill. Bottom area: two buttons "Generate Now" (gradient pink-orange pill) and "View Queue" (ghost button). Corner: glassmorphism quick-generate modal trigger.

---

### Screen 3: Post Review Queue

**Stitch Prompt:**
> Social media post review queue dashboard screen. White background main area. Top: filter bar with pill tabs for All / Twitter / Threads / pending / approved / posted. Below: vertical list of post cards, each being a white rounded card (border-radius 16px) with: top row showing platform badge (dark pill), status badge (colored pill), scheduled date. Middle: editable post text body in gray input area with character count progress bar (green-amber-red). Bottom action row: ghost Edit button, green Approve button, gray Regenerate button, primary Post Now button, red trash icon. Cards stack with 12px gap. Sidebar navigation matches dashboard.

---

### Screen 4: Schedule Settings

**Stitch Prompt:**
> Schedule configuration settings page in a dashboard. White content card area. Two platform sections (Twitter/X and Threads) each in a white card with rounded corners. Each card has: platform logo + name + enable/disable toggle switch (gradient pink when on). Below toggle: "Posts per day" label with a range slider (1-10), thumb styled in gradient pink. "Preferred time windows" section with pill checkbox group: Morning / Afternoon / Evening / Custom. "Auto-generate 30 min before slot" toggle. "Auto-approve posts" toggle with warning text. Save button at bottom. Calm white/light gray background.

---

### Screen 5: Profile & Context Setup

**Stitch Prompt:**
> User profile and AI context configuration form in a SaaS dashboard. Clean white card layout. Form fields: "Your Niche / Topic" text input with placeholder "e.g. AI productivity tools". "Website / Product URL" input. "Brand Voice" — four pill-style radio buttons: Professional / Casual / Witty / Minimal (selected state: gradient pink fill). "Target Audience" textarea. "Keywords / Hashtags" — multi-tag input with removable pink pill tags. Save Profile button in gradient pink-orange. Sidebar navigation on left.

---

### Screen 6: Extension Setup

**Stitch Prompt:**
> Browser extension setup guide screen inside a SaaS dashboard. Top: large heading "Connect Your Browser Extension". Numbered step list with icon circles: 1) Download Extension (with Chrome button), 2) Open Extension Popup, 3) Click Connect to Dashboard. Below: two platform status cards side by side — Twitter/X card and Threads card, each showing a green dot "Connected" or red dot "Disconnected", last seen timestamp, and a Reconnect button. Extension connection status badge at top of the card area. Illustrated or icon-based step graphics to the right of each step.

---

### Screen 7: Post History

**Stitch Prompt:**
> Post history log page in a social media dashboard. Table-style layout with white rounded card container. Column headers: Platform, Post Preview, Status, Scheduled, Posted At, Actions. Each row: platform badge pill, truncated post text (max 60 chars + ellipsis), colored status badge, formatted timestamps, view icon + re-queue icon buttons. Alternating row backgrounds (white / #FAFAFA). Pagination at bottom. Filter by platform and date range at top. Sidebar navigation on left.

---

## 7. Iconography

Use **Lucide React** icon set (consistent with shadcn/ui):

| Action | Icon |
|---|---|
| Dashboard | `LayoutDashboard` |
| Post Queue | `ListChecks` |
| Schedule | `CalendarClock` |
| Profile | `UserCircle` |
| Extension | `Puzzle` |
| History | `History` |
| Generate | `Sparkles` |
| Approve | `CheckCircle` |
| Regenerate | `RefreshCcw` |
| Delete | `Trash2` |
| Post Now | `Send` |
| Twitter/X | `Twitter` |
| Settings | `Settings` |

---

## 8. Motion & Interactions

### Transitions
- Page transitions: `opacity 0.2s ease, transform 0.2s ease`
- Card hover: `transform: translateY(-2px)`, `box-shadow` increase
- Button press: `transform: scale(0.97)`
- Toggle: `transition: background 0.25s ease`

### Loading States
- Skeleton loaders: animated shimmer `background: linear-gradient(90deg, #F0F0F0 25%, #E0E0E0 50%, #F0F0F0 75%)`, `background-size: 200% 100%`
- "Generating..." button state: spinner + "Generating post..." text, disabled

### Notifications / Toasts
- Top-right position
- Success: green left border, `#D1FAE5` background
- Error: red left border, `#FEE2E2` background
- Info: blue left border, `#EFF6FF` background
- Auto-dismiss after 4s

---

## 9. Responsive Breakpoints

| Breakpoint | Width | Layout Change |
|---|---|---|
| Mobile | < 768px | Sidebar collapses to bottom tab bar |
| Tablet | 768–1024px | Sidebar narrows to icons only (48px) |
| Desktop | > 1024px | Full sidebar + content layout |

---

## 10. Stitch Project Settings

When generating screens via Stitch MCP, use these consistent settings:

```
Platform: Web (Desktop-first)
Width: 1440px
Style: Modern SaaS · Warm Editorial · Glassmorphism accents
Color mood: Peach-to-lavender gradient warmth
Typography mood: Mixed serif-italic display + clean sans-serif body
Component density: Comfortable (not cramped)
```

### Global Context Prefix for All Stitch Prompts
Always prepend this to any screen generation prompt:

> **DESIGN SYSTEM:** SocialPilot Lite SaaS dashboard. Warm gradient background (peach #FDDEC8 → rose #F5C6D0 → lavender #E8D5F0). White cards with 16px radius and subtle shadow. Primary action color: gradient pink-to-orange (#FF6B8A → #FF8E53). Headlines: Playfair Display italic for display type, Inter for UI. Sidebar navigation 260px wide white panel. Reference aesthetic: Sociafy by Orbix Studio.

---

## 11. Accessibility

- Minimum contrast ratio: **4.5:1** for body text, **3:1** for large text
- All interactive elements have `:focus-visible` outlines: `2px solid #FF6B8A` offset `2px`
- Status colors are never the sole indicator — always pair with icon or label
- Form labels always visible (not placeholder-only)
- Extension popup: keyboard navigable

---

*End of DESIGN.md v1.0 — SocialPilot Lite*
