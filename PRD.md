# Product Requirements Document
## SocialPilot Lite — Browser-Extension Social Automation Tool

**Version:** 1.0  
**Status:** Draft  
**Author:** Miza  
**Last Updated:** April 2026

---

## 1. Overview

### 1.1 Product Summary

SocialPilot Lite is a web-based automation dashboard that generates, schedules, and autonomously posts AI-crafted content to **Twitter/X** and **Threads** using browser extensions as the posting mechanism (bypassing official APIs). The AI generates trend-aware, SEO-optimized posts using **Groq** (LLM) + live web search. Users review and edit posts before they go live, or let the system auto-post on schedule.

### 1.2 Problem Statement

- Twitter/X and Threads APIs are unreliable, expensive, or rate-limited for indie builders
- Manual posting is time-consuming and inconsistent
- Creating trend-aware content daily for multiple platforms requires constant research
- Existing tools are expensive SaaS with no free tier for solopreneurs

### 1.3 Solution

A self-hosted dashboard + browser extension combo that:
1. Takes a user's niche/URL as context
2. Generates platform-appropriate posts using Groq + web search
3. Displays posts in a review queue
4. Posts autonomously via browser extension at scheduled times

---

## 2. Goals and Non-Goals

### Goals
- Generate SEO/trend-optimized posts for Twitter and Threads
- Let users define a posting schedule (N posts/day per platform)
- Support manual generation on demand
- Auto-generate posts 30 minutes before each scheduled slot
- Allow editing before publishing
- Store sessions and post history in Supabase
- Post via browser extension (no official API required)

### Non-Goals (v1)
- Support for LinkedIn, Instagram, Facebook (future)
- Native mobile app
- Multi-user / team collaboration
- Analytics / engagement metrics
- Image/video generation

---

## 3. User Personas

### Primary: Solo Builder / Indie Hacker
- Building a product or content brand alone
- Wants automated presence without paying for expensive tools
- Comfortable setting up a Chrome extension and a web dashboard

### Secondary: Niche Content Creator
- Runs a blog, newsletter, or affiliate site
- Wants consistent social posting to drive traffic
- Non-technical but can follow a setup guide

---

## 4. Core Features

---

### 4.1 Onboarding and Context Setup

**Description:** User provides their niche/product context so the AI can generate relevant posts.

**Fields:**

| Field | Description |
|---|---|
| Niche / Topic | e.g. "AI productivity tools", "vegan recipes" |
| Website / Product URL | Scraped for context (homepage, blog headlines) |
| Brand Voice | Dropdown: Professional / Casual / Witty / Minimal |
| Target Audience | Free text (e.g. "developers, solopreneurs") |
| Keywords / Hashtags | CSV list of preferred keywords |

**Stored in:** `profiles` table in Supabase  
**Behavior:** Context is injected into every Groq generation prompt

---

### 4.2 Schedule Configuration

**Description:** Define how many times per day to post, for each platform.

**Per Platform (Twitter, Threads):**
- Toggle: Enabled / Disabled
- Posts per day: 1-10 (slider)
- Preferred time windows: Morning / Afternoon / Evening / Custom times
- Auto-generate 30 min before slot: Toggle (default ON)

**Stored in:** `schedules` table in Supabase  
**Behavior:**
- System calculates next N posting times based on config
- Cron job checks every 5 min for upcoming slots
- If auto-generate is ON and no post is queued, triggers generation 30 min before slot

---

### 4.3 AI Post Generation

**Description:** Groq generates trend-aware, platform-specific posts.

#### Generation Flow

1. Fetch trending topics via web search (Tavily / SerpAPI free tier)
2. Filter trends relevant to user's niche
3. Build prompt: niche + URL context + trending topics + platform constraints
4. Call Groq API (`llama-3.3-70b-versatile` or `mixtral-8x7b`)
5. Parse output into structured post objects
6. Add to review queue

#### Platform Constraints Applied at Generation

| Platform | Character Limit | Hashtags | Format |
|---|---|---|---|
| Twitter/X | 280 chars | Max 3 recommended | Single tweet (v1) |
| Threads | 500 chars | Max 5 recommended | Single post (v1) |

#### Generation Modes

- **Manual:** User clicks "Generate Now" from dashboard
- **Scheduled Auto:** Triggered 30 min before a scheduled slot (background cron)
- **Bulk:** Generate 7-day queue on demand

#### Prompt Template (internal)

```
You are a social media expert for [NICHE].
Context from [URL]: [SCRAPED_HEADLINES]
Trending now: [SEARCH_RESULTS]
Target audience: [AUDIENCE]
Brand voice: [VOICE]

Generate 1 post for [PLATFORM].
Rules:
- Max [CHAR_LIMIT] characters (strict)
- Include max [MAX_HASHTAGS] relevant hashtags
- SEO-optimized, conversational, scroll-stopping first line
- No emojis unless voice is Casual or Witty
- End with a CTA or question when appropriate

Return ONLY the post text, nothing else.
```

---

### 4.4 Review Queue (Dashboard)

**Description:** All generated posts land here for user review before posting.

**Post Card UI:**
- Platform badge (Twitter / Threads)
- Post text (editable inline)
- Character count indicator (green = safe, amber = near limit, red = over)
- Scheduled time
- Status: `pending_review` / `approved` / `posted` / `failed`
- Actions: Edit, Approve, Regenerate, Delete, Post Now

**Filters:** By platform, by status, by date

**Behavior:**
- Posts with `approved` status are eligible for auto-posting at their scheduled time
- Posts with `pending_review` will NOT auto-post (safety guardrail, configurable)
- User can toggle: "Auto-approve generated posts" for full autonomy mode

---

### 4.5 Browser Extension — Posting Engine

**Description:** A Chrome/Firefox extension that listens for posting commands from the dashboard and executes posts by automating the Twitter/X and Threads web UIs.

#### Architecture

```
Dashboard → Supabase (post_queue table) → Extension polls every 60s
→ Extension detects due posts → Opens platform tab (or uses existing)
→ Injects post text into composer → Submits
→ Updates post status in Supabase
```

#### Extension Permissions Required

- `tabs`
- `scripting`
- `storage`
- `alarms`
- `https://twitter.com/*`
- `https://x.com/*`
- `https://threads.net/*`

#### Extension Flow

1. Extension polls Supabase REST API for posts with `status = approved` and `scheduled_at <= now`
2. For each due post:
   - Opens platform in background tab (or focuses existing)
   - Navigates to compose URL or triggers compose button
   - Injects text into textarea via DOM manipulation
   - Clicks Post/Submit button
   - Waits for success confirmation element
   - Updates `status = posted`, sets `posted_at = now()`
3. On failure: retries once after 30s, then sets `status = failed` with error log

#### DOM Selector Targets

| Platform | Compose Button | Text Area | Submit Button |
|---|---|---|---|
| Twitter/X | `[data-testid="SideNav_NewTweet_Button"]` | `[data-testid="tweetTextarea_0"]` | `[data-testid="tweetButtonInline"]` |
| Threads | Compose URL or `[aria-label="New post"]` | `div[contenteditable="true"]` | `[data-pressable-container] button:last-child` |

> Note: DOM selectors are subject to platform UI changes. Log `failed` posts and alert user when selectors stop working.

---

### 4.6 Post History

**Description:** Log of all posted content.

**Columns:** Platform, Post text (truncated), Status badge, Scheduled time, Posted time, Actions (view full, re-queue)

**Stored in:** `posts` table in Supabase

---

## 5. Technical Architecture

### 5.1 Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| AI / LLM | Groq API (llama-3.3-70b-versatile) |
| Web Search | Tavily API (free tier) or SerpAPI |
| Database | Supabase (Postgres + Realtime) |
| Auth | Supabase Auth (email/password + magic link) |
| Background Jobs | Vercel Cron Jobs |
| Hosting | Vercel (free tier) |
| Browser Extension | Manifest V3 (Chrome-first, Firefox compat) |

---

### 5.2 Database Schema

#### `profiles`

```sql
id           uuid PRIMARY KEY REFERENCES auth.users
niche        text
website_url  text
brand_voice  text  -- 'professional' | 'casual' | 'witty' | 'minimal'
target_audience text
keywords     text[]
created_at   timestamptz DEFAULT now()
```

#### `schedules`

```sql
id             uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id        uuid REFERENCES profiles(id) ON DELETE CASCADE
platform       text  -- 'twitter' | 'threads'
enabled        boolean DEFAULT true
posts_per_day  int DEFAULT 2
time_slots     text[]  -- e.g. ['09:00', '17:00']
auto_generate  boolean DEFAULT true
auto_approve   boolean DEFAULT false
created_at     timestamptz DEFAULT now()
updated_at     timestamptz DEFAULT now()
```

#### `posts`

```sql
id                uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id           uuid REFERENCES profiles(id) ON DELETE CASCADE
platform          text NOT NULL
content           text NOT NULL
char_count        int
status            text DEFAULT 'pending_review'
                  -- 'pending_review' | 'approved' | 'queued' | 'posting' | 'posted' | 'failed'
scheduled_at      timestamptz
posted_at         timestamptz
error_log         text
generation_source text  -- 'manual' | 'auto_scheduled' | 'bulk'
trend_context     jsonb -- stores trending topics used during generation
created_at        timestamptz DEFAULT now()
updated_at        timestamptz DEFAULT now()
```

#### `extension_sessions`

```sql
id                uuid PRIMARY KEY DEFAULT gen_random_uuid()
user_id           uuid REFERENCES profiles(id) ON DELETE CASCADE
platform          text
is_connected      boolean DEFAULT false
last_seen_at      timestamptz
extension_version text
created_at        timestamptz DEFAULT now()
```

---

### 5.3 API Routes

#### `POST /api/generate`

Triggers AI post generation for a given platform.

**Request body:**
```json
{
  "platform": "twitter",
  "scheduled_at": "2026-04-07T17:00:00Z",
  "context_override": null
}
```

**Flow:**
1. Load user profile from Supabase
2. Call Tavily for trending topics in user's niche
3. Optionally scrape user's website headlines (cached 1hr in Supabase)
4. Build prompt with all context
5. Call Groq API
6. Validate output (char count enforcement, empty check)
7. Insert post into `posts` with `status = pending_review`
8. Return post object

#### `GET /api/cron/scheduler` (Vercel Cron, every 5 min)

```
For each user with enabled schedules:
  For each platform schedule:
    Compute upcoming slots in next 60 minutes
    For each slot:
      If no post queued for this slot AND auto_generate = true:
        Call /api/generate
      If post exists with status = approved AND scheduled_at <= now:
        Set status = 'queued' (extension will pick up)
```

---

### 5.4 Extension Architecture

**Files:**
```
extension/
  manifest.json         -- MV3 manifest
  background.js         -- Service worker: polls Supabase, triggers posting
  content/
    twitter.js          -- DOM automation for Twitter/X
    threads.js          -- DOM automation for Threads
  popup/
    popup.html          -- Connection status UI
    popup.js
  lib/
    supabase.js         -- Supabase client (uses stored JWT)
```

**Auth flow:** User logs into dashboard, copies their JWT (or extension auto-captures via `chrome.cookies`), stores in `chrome.storage.local`. Used for all Supabase API calls from extension.

---

## 6. UI Screens

### Screen 1: Dashboard / Home
- Stats bar: Posts today, Scheduled this week, Pending review count
- Upcoming posts timeline (next 24h) 
- Quick actions: Generate Now, View Queue

### Screen 2: Post Queue
- Filterable list of all pending/approved posts
- Inline editing with char count
- Bulk approve action

### Screen 3: Schedule Settings
- Per-platform toggles, posts-per-day slider, time pickers
- Auto-generate / auto-approve toggles

### Screen 4: Profile and Context
- Niche, URL, brand voice, audience, keywords

### Screen 5: Extension Setup
- Step-by-step install guide
- Connection status per platform (green/red indicator)
- Manual reconnect button

### Screen 6: Post History
- Full log of posted content with timestamps and status badges

---

## 7. User Flows

### Flow A: First-Time Setup
1. Sign up via Supabase Auth
2. Complete Profile and Context form
3. Configure schedule for each platform
4. Install browser extension from setup page
5. Log in to Twitter and Threads in browser
6. Extension detects active sessions, dashboard shows "Connected"

### Flow B: Manual Generation
1. Click "Generate Now" from dashboard
2. Select platform
3. AI generates post (2-5 sec via Groq)
4. Post appears in queue with `pending_review` status
5. User reviews, edits inline, clicks Approve
6. Post queued for next available slot or posted immediately via "Post Now"

### Flow C: Autonomous Daily Posting
1. Schedule runs in background (Vercel Cron)
2. 30 min before slot: auto-generates post
3. If auto-approve ON: status automatically set to `approved`
4. Extension polls, picks up post at scheduled time
5. Extension posts to platform via DOM automation
6. Status updated to `posted`
7. User sees completed post in History

---

## 8. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Post generation latency | Less than 5 seconds (Groq is fast) |
| Extension polling interval | 60 seconds |
| Cron job frequency | Every 5 minutes |
| Post delivery accuracy | Within plus/minus 2 minutes of scheduled time |
| Platform selector maintenance | Review on failed post spike |
| Data retention | Posts kept 90 days |

---

## 9. Security

- Supabase RLS enforced on all tables: users only access their own data
- Extension stores JWT in `chrome.storage.local` (not `localStorage`)
- JWT refresh handled by Supabase client library
- No platform credentials stored anywhere: extension relies on existing browser sessions
- Groq and Tavily API keys stored as server-side environment variables only

---

## 10. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Platform UI changes break selectors | Monitor `failed` post rate; alert user; maintain selector update process |
| Platform ToS violation | User assumes responsibility; intended for personal/low-volume use |
| Groq free tier rate limits | Queue requests, exponential backoff on retry |
| Browser must be open for posting | Document clearly in onboarding; show "Browser offline" warning on dashboard |
| Extension JWT expiry | Auto-refresh on poll; redirect to re-auth if refresh fails |

---

## 11. Milestones

| Phase | Scope | Target |
|---|---|---|
| Phase 1 | Auth + Profile setup + DB schema + Groq generation route | Week 1 |
| Phase 2 | Review queue UI + Schedule config UI | Week 2 |
| Phase 3 | Browser extension v1 (Twitter/X posting) | Week 3 |
| Phase 4 | Threads extension support + cron scheduler | Week 4 |
| Phase 5 | Auto-generate pipeline + end-to-end testing | Week 5 |
| Phase 6 | Error handling, polish, extension packaging | Week 6 |

---

## 12. Open Questions

- [ ] Web search provider: Tavily (best free tier) vs SerpAPI vs DuckDuckGo scraping?
- [ ] Should auto-approve default to OFF for safety, with clear opt-in?
- [ ] Threads thread support (multi-post chains) in v1 or v2?
- [ ] How many posts/day before Twitter/Threads flags automated behavior?
- [ ] Does extension need the browser window visible, or does a minimized window work?
- [ ] Store Groq API key per-user (multi-tenant future) or single key server-side?

---

*End of PRD v1.0*
