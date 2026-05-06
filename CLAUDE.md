# CLAUDE.md — Engineering SOP

## Collaboration Rules
- **Concise mode always.** No narration, no explanations unless "Why?" is asked. Execute and confirm only.
- **After functional task:** offer to stage + commit.
- **Default stack:** Tailwind CDN + EmailJS. No React unless specified.
- **X icon:** always use `M18.244 2.25h3.308l-7.227 8.26...` SVG — never Twitter bird.

---

## Local Server
- Start: `node serve.mjs` → `http://localhost:3001`
- Screenshot: `node screenshot.mjs http://localhost:3001`
- Never screenshot `file:///`. Never start second server instance.
- Screenshots → `./temporary screenshots/screenshot-N.png` (auto-increment).

---

## System Architecture

### Dual-Env Storage Pattern
- **Local (serve.mjs):** reads/writes `data/tables.json` via `fs` (synchronous)
- **Production (Vercel api/*.js):** Redis via `ioredis` + `process.env.baza_REDIS_URL`
- Key: `'bedem_tables'` — single JSON blob, array of table objects
- Table shape: `{ id, sector, price_category, minimum_spend, seats, bookings:[] }`
- Booking shape: `{ date, time, name, phone, email, guests }`
- Always: `redis.disconnect()` after every operation
- Redis config: `{ maxRetriesPerRequest: 2, connectTimeout: 5000, enableReadyCheck: false }`

### Vercel API Rules
- One file per endpoint: `api/book.js`, `api/cancel.js`, etc.
- **Never import from other api/ files** — each handler is fully self-contained
- Dynamic import ioredis: `const { default: Redis } = await import('ioredis')`
- `vercel.json` timeouts: chat=15s, admin-seed=10s, all others=5s
- Env var naming: Vercel Storage prefixes with database name → `baza_REDIS_URL` not `REDIS_URL`

### Reservation Logic
- Read full store → mutate in memory → write full store back (no partial updates)
- Conflict check: `(table.bookings||[]).find(b => b.date===date && b.time===time)`
- Cancel: filter by exact `date+time` match, check length before/after to detect missing
- Status codes: 400 missing fields, 404 not found, 409 conflict, 200 success, 500 error

### Admin Panel
- Vanilla JS only — no framework
- State: `tables`, `dayBookings`, `currentDate`, `currentTime`, `activeEntry`
- Polling: `setInterval(refresh, 7000)` — full refresh pattern, no WebSocket
- `refresh()` = `Promise.all([loadTables(), loadDayBookings()])`

### AI Chatbot (Vercel)
- `api/chat.js` — model `claude-haiku-4-5-20251001`, max_tokens 600
- Keep last 8 messages: `messages.slice(-8)`
- Dual language: `?lang=en` / `?lang=sr` → separate system prompts
- Language lock: inject synthetic user/assistant exchange at head of messages
- Never do bookings in chat — redirect only

### Bootstrap
- Seed endpoint: `GET /api/admin-seed` — idempotent, `?force=1` to overwrite
- Seed only runs if `bedem_tables` key is empty

---

## SVG Floor Plan — Coordinate System
- Grid: 5 cols × 4 rows = 20 tables
- `COLS = [30, 122, 214, 306, 398]` — x positions
- `ROWS = [38, 118, 232, 312]` — y positions
- Position formula: `x = COLS[i % 5]`, `y = ROWS[Math.floor(i / 5)]`
- Table rect: 72×50px, rx=6
- Sector divider line at y=197
- ViewBox: `0 0 500 418`, `width:100%` (responsive)
- Available state: fill `#0B2018`, stroke `#1A7A50`, text `#4ADE80`
- Occupied state: fill `#290D0D`, stroke `#9B1E1E`, text `#F87171`
- Highlight animation: `drop-shadow(0 0 8px #C4973A)` keyframe, 1.2s × 2, auto-remove after 2600ms

---

## UI/UX Core

### Brand Colors
- Background: `#0A0A0A` / `#0D0D0D`
- Gold: `#C4973A`
- Cream: `#F2EBD9`
- Borders: `#1A1A1A` / `#252525` (layered depth)
- Never use default Tailwind blue/indigo as primary

### Typography
- Headings: Playfair Display or Cormorant Garamond (serif)
- Body: Inter (sans)
- Large headings: `letter-spacing: -0.03em`
- Body: `line-height: 1.7`
- Monospace UI (admin): Courier New

### Layout
- Single `index.html` — all styles inline, unless specified otherwise
- Tailwind CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive
- Always `overflow-x: hidden` on `body`

### Animations
- Only animate `transform` and `opacity` — never `transition-all`
- Reveal pattern: `.reveal { opacity:0; transform:translateY(36px) }` → `.visible { opacity:1; transform:none }` via IntersectionObserver
- Stagger: `.reveal-d1` through `.reveal-d4` (0.1s–0.4s delays)
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)` for reveals, `cubic-bezier(0.4, 0, 0.2, 1)` for UI transitions
- Button hover fill: `::before` pseudo translateX(-101%→0), `z-index:1` keeps text visible

### Noise/Texture
- Fixed pseudo on `body::after`: SVG `feTurbulence` filter, `opacity:0.028`, `pointer-events:none`

### Shadows
- Never flat `shadow-md` — use layered, color-tinted, low opacity
- Gold glow: `box-shadow: 0 0 0 3px rgba(196,151,58,0.12)`

---

## Mobile Nav — Non-Negotiable
- Always `overflow-x: hidden` on `body`
- Desktop nav hidden at `≤768px`, hamburger shown
- Hamburger: 3 spans, top/bottom rotate ±45° + translateY on open, middle opacity→0
- Overlay: `position:fixed; inset:0; background:rgba(8,8,8,0.98); z-index:190`
- Toggle: `opacity:0; pointer-events:none` → `.open { opacity:1; pointer-events:all }`
- Close button: X SVG icon (not "✕" text), top-right corner
- Body overflow lock when menu open
- Nav items: enough padding for long words (test "Galerija", "Rezervacije", "Događaji" at 375px)

---

## Modal Pattern
- Overlay: `fixed inset-0 bg-black/85 z-50`
- Close: backdrop click + X button
- Body: dynamic `innerHTML` injection (book form or info view)
- XSS: always run user-data through `esc()` before innerHTML
  ```js
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;') }
  ```
- Auto-focus first input: `setTimeout(() => el?.focus(), 50)`

---

## Multi-Page Architecture
- Share nav + footer HTML across all pages
- Reference pages: `index.html`, `dogadjaji.html`, `poklon-kartice.html`, `press.html`, `privatna-sala.html`, `vinska-karta.html`
- English mirror: `en/` folder, identical structure, `lang="en"`

---

## Brand Assets
- Check `brand_assets/` before designing — use real assets, not placeholders
- If color palette defined there, use exact values only

---

## Error Prevention — Lessons from This Build

- **Vercel env var naming:** Vercel Storage auto-prefixes vars with DB name (e.g. `baza_REDIS_URL`). Never assume `REDIS_URL`.
- **Redis always disconnect:** missing `redis.disconnect()` causes function timeout on Vercel.
- **ioredis dynamic import:** use `await import('ioredis')` not top-level — Vercel bundler compatibility.
- **No `fileURLToPath` / `import.meta.url` in api/*.js** — Vercel bundler breaks on these. api files must be fully self-contained with no path resolution.
- **Read-only FS on Vercel:** never write files in serverless functions — Redis only.
- **SVG in admin panel:** use `createElementNS(NS, tag)` not `innerHTML` for SVG elements.
- **Sidebar entry onclick with interpolated strings:** escape all user data before injecting into `innerHTML`; use `esc()`.
- **Mobile overflow clip:** any `position:relative` ancestor with `overflow:hidden` clips fixed overlays — keep mobile overlay at body level.
- **EmailJS init:** call `emailjs.init({publicKey:'...'})` before any send call, not lazily.
- **`transition-all` banned:** causes layout jank and paints. Use explicit property transitions.
- **Redis seed is idempotent by default:** visiting `/api/admin-seed` without `?force=1` is safe and won't overwrite data.
- **Admin panel tables missing:** if floor map is empty, Redis key `bedem_tables` is unset — hit `/api/admin-seed`.
- **Dual-env divergence risk:** serve.mjs and api/*.js have separate logic. If you update booking rules in one, update the other manually.
