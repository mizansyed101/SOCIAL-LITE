# Technical Architecture
## SocialPilot Lite

---

## System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                      USER BROWSER                           │
│                                                             │
│   ┌──────────────────────┐    ┌──────────────────────────┐  │
│   │   Next.js Dashboard  │    │   Chrome Extension       │  │
│   │   (Vercel)           │    │   (Manifest V3)          │  │
│   │                      │    │                          │  │
│   │  - Review Queue      │    │  - Polls Supabase (60s)  │  │
│   │  - Schedule Config   │    │  - Injects DOM on X.com  │  │
│   │  - Post History      │    │  - Injects DOM on        │  │
│   │  - Generate Now      │    │    threads.net           │  │
│   └────────┬─────────────┘    └──────────┬───────────────┘  │
│            │                             │                   │
└────────────┼─────────────────────────────┼───────────────────┘
             │                             │
             ▼                             ▼
     ┌───────────────────────────────────────────┐
     │              SUPABASE                     │
     │                                           │
     │  - Auth (JWT)                             │
     │  - Postgres (profiles, posts, schedules)  │
     │  - REST API (used by extension)           │
     │  - RLS (row-level security)               │
     └────────────────┬──────────────────────────┘
                      │
             ┌────────┴────────┐
             │                 │
             ▼                 ▼
    ┌─────────────┐   ┌─────────────────┐
    │  GROQ API   │   │  TAVILY API     │
    │  (LLM gen)  │   │  (web search /  │
    │             │   │  trending)      │
    └─────────────┘   └─────────────────┘
             ▲
             │
    ┌─────────────────┐
    │  VERCEL CRON    │
    │  /api/cron/     │
    │  scheduler      │
    │  (every 5 min)  │
    └─────────────────┘
```

---

## Key Data Flows

### Generation Flow
```
User clicks "Generate Now"
  → POST /api/generate { platform, scheduled_at }
  → Load profile from Supabase
  → Tavily.search("trending [niche] topics today")
  → Optionally fetch [website_url] headlines (cached)
  → Build prompt
  → Groq.chat.completions.create(...)
  → Validate output (char limit, not empty)
  → Supabase INSERT into posts (status = 'pending_review')
  → Return post to frontend
  → Frontend adds card to queue
```

### Scheduled Auto-Post Flow
```
Vercel Cron fires every 5 min
  → GET /api/cron/scheduler
  → For each user with enabled schedules:
      → Calculate next slots in next 60 min
      → If slot needs post AND auto_generate = true:
          → Call /api/generate internally
      → If post exists with status='approved' AND scheduled_at <= now:
          → UPDATE posts SET status='queued'
  → Extension polls Supabase REST
  → Finds status='queued' posts
  → Executes DOM posting
  → UPDATE posts SET status='posted', posted_at=now()
```

### Extension Auth Flow
```
User opens extension popup
  → If no JWT stored:
      → Show "Connect to Dashboard" button
      → On click: open dashboard login page
      → Dashboard on login: sends JWT to extension via chrome.runtime.sendMessage
      → Extension stores JWT in chrome.storage.local
  → Heartbeat: extension sends PATCH to extension_sessions (last_seen_at)
  → Dashboard polls extension_sessions to show connection status
```

---

## Environment Variables

### Next.js (server-side only)
```env
GROQ_API_KEY=gsk_...
TAVILY_API_KEY=tvly-...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...   # for cron route only
CRON_SECRET=random_secret          # validates cron route calls
```

### Extension
```javascript
// Hardcoded in extension lib/config.js (public values only)
const SUPABASE_URL = "https://xxx.supabase.co"
const SUPABASE_ANON_KEY = "eyJ..."
// JWT loaded at runtime from chrome.storage.local
```

---

## Groq Model Selection

| Model | Speed | Context | Recommended Use |
|---|---|---|---|
| `llama-3.3-70b-versatile` | Fast | 128k | Default — best quality |
| `llama-3.1-8b-instant` | Very fast | 128k | Fallback if rate limited |
| `mixtral-8x7b-32768` | Fast | 32k | Alternative |

Use `llama-3.3-70b-versatile` as default. Fall back to `llama-3.1-8b-instant` on `429` errors.

---

## Supabase RLS Policies

```sql
-- profiles: users can only read/write their own row
CREATE POLICY "own profile only" ON profiles
  USING (auth.uid() = id);

-- posts: users can only see their own posts
CREATE POLICY "own posts only" ON posts
  USING (auth.uid() = user_id);

-- schedules: users can only see their own schedules
CREATE POLICY "own schedules only" ON schedules
  USING (auth.uid() = user_id);

-- extension_sessions: users can only see their own sessions
CREATE POLICY "own sessions only" ON extension_sessions
  USING (auth.uid() = user_id);
```

---

## Extension DOM Strategy

### Posting on Twitter/X

```javascript
// 1. Navigate to compose
await chrome.tabs.create({ url: 'https://x.com/compose/tweet', active: false })

// 2. Wait for textarea
await waitForElement('[data-testid="tweetTextarea_0"]', 5000)

// 3. Inject text (must use clipboard or execCommand to trigger React state)
const textarea = document.querySelector('[data-testid="tweetTextarea_0"]')
textarea.focus()
document.execCommand('insertText', false, postContent)

// 4. Wait for submit button to enable
await waitForElement('[data-testid="tweetButtonInline"]:not([disabled])', 3000)

// 5. Click submit
document.querySelector('[data-testid="tweetButtonInline"]').click()

// 6. Wait for success (URL change or toast)
await waitForUrlChange('https://x.com/', 8000)
```

### Posting on Threads

```javascript
// 1. Navigate to threads
await chrome.tabs.create({ url: 'https://www.threads.net/', active: false })

// 2. Click new post button
await waitForElement('[aria-label="New post"]', 5000)
document.querySelector('[aria-label="New post"]').click()

// 3. Wait for composer
await waitForElement('div[contenteditable="true"]', 3000)

// 4. Inject text
const composer = document.querySelector('div[contenteditable="true"]')
composer.focus()
document.execCommand('insertText', false, postContent)

// 5. Click post
// Button text varies — look for button containing "Post" text
const buttons = Array.from(document.querySelectorAll('button'))
const postBtn = buttons.find(b => b.textContent.trim() === 'Post')
postBtn?.click()
```

---

## Cron Job Setup (Vercel)

In `vercel.json`:
```json
{
  "crons": [
    {
      "path": "/api/cron/scheduler",
      "schedule": "*/5 * * * *"
    }
  ]
}
```

Route validation:
```typescript
// app/api/cron/scheduler/route.ts
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response('Unauthorized', { status: 401 })
  }
  // ... scheduler logic
}
```

---

*End of Architecture Doc*
