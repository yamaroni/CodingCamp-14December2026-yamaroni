# Design Document

## Overview

The Todo List Life Dashboard is a zero-dependency, single-page web application delivered as three files: `index.html`, `css/style.css`, and `js/app.js`. Everything runs in the browser; there is no build step, no server, and no external library. State is held in memory during the session and written to `localStorage` on every mutation.

### Key Decisions

| Decision | Choice | Rationale |
|---|---|---|
| No frameworks | Vanilla JS + DOM APIs | Matches TC-1; reduces complexity and load time |
| Single JS file | `js/app.js` | Matches TC-1 folder rules; keeps module boundaries in code comments |
| Data format | JSON arrays in `localStorage` | Simple, human-readable, no serialiser dependency |
| Timer implementation | `setInterval` (1 s) | Sufficient precision for a 25-min Pomodoro; `requestAnimationFrame` would be overkill |
| Task identity | `crypto.randomUUID()` (fallback: `Date.now() + Math.random()`) | Collision-free IDs without a library |
| URL validation | `new URL(value)` constructor | Native, no regex needed; catches malformed URLs reliably |

---

## Architecture

The app is **event-driven** with a single source-of-truth in memory that is synced to `localStorage` on every write.

```mermaid
flowchart TD
    subgraph Browser
        HTML[index.html\nDOM skeleton]
        CSS[css/style.css\nTheme + layout]
        JS[js/app.js]
    end

    subgraph app.js modules (logical sections)
        STORE[Storage Module\nread / write localStorage]
        CLOCK[Clock Module\nsetInterval 1s]
        TIMER[Timer Module\nsetInterval 1s]
        TODO[Todo Module\nCRUD + render]
        LINKS[Links Module\nCRUD + render]
        INIT[init()\nbootstrap on DOMContentLoaded]
    end

    HTML -->|loads| CSS
    HTML -->|loads| JS
    INIT --> STORE
    INIT --> CLOCK
    INIT --> TIMER
    INIT --> TODO
    INIT --> LINKS
    TODO -->|read/write| STORE
    LINKS -->|read/write| STORE
    STORE -->|localStorage.getItem\nlocalStorage.setItem| LS[(localStorage)]
```

---

## Page Layout

The page uses CSS Grid. On wide viewports (≥ 768 px) the four sections sit in a two-column, two-row grid. On narrow viewports (< 768 px) they stack into a single column.

```
┌──────────────────────────────────────────────┐
│          GREETING / CLOCK   (full width)     │
├───────────────────────┬──────────────────────┤
│    FOCUS TIMER        │    TO-DO LIST        │
├───────────────────────┴──────────────────────┤
│          QUICK LINKS        (full width)     │
└──────────────────────────────────────────────┘
```

**Responsive breakpoint** – at `max-width: 767px` the grid collapses to one column so each section spans the full width.

---

## Components and Interfaces

### 1. Clock Module

**Responsibility:** Update the greeting, time, and date display every second.

```
clockModule
  start()          → void   // calls tick() immediately, then setInterval(tick, 1000)
  tick()           → void   // reads new Date(), calls getGreeting(), updates DOM
  getGreeting(h)   → string // h = current hour (0–23); returns greeting string
  formatTime(d)    → string // returns "HH:MM:SS"
  formatDate(d)    → string // returns "Weekday, Month DD, YYYY"
```

**Greeting map** (implements Requirements 1.3–1.6):

| Hour range | String |
|---|---|
| 5 – 11 | "Good Morning ☀️" |
| 12 – 17 | "Good Afternoon 🌤️" |
| 18 – 20 | "Good Evening 🌆" |
| 21 – 23, 0 – 4 | "Good Night 🌙" |

**DOM targets:** `#greeting`, `#clock`, `#date`

---

### 2. Timer Module

**Responsibility:** Manage the 25-minute Pomodoro countdown.

```
timerModule
  TOTAL_SECONDS  = 1500      // 25 × 60
  remaining      → number    // seconds left (mutable)
  intervalId     → number|null

  init()         → void      // reset display to 25:00; wire button events
  start()        → void      // setInterval(tick, 1000); toggle button states
  stop()         → void      // clearInterval; toggle button states
  reset()        → void      // stop(); remaining = TOTAL_SECONDS; updateDisplay()
  tick()         → void      // remaining--; updateDisplay(); if 0 → onComplete()
  onComplete()   → void      // stop(); flash ring or play beep; show "Session complete!" banner
  updateDisplay()→ void      // format remaining → "MM:SS"; set #timer-display textContent
  formatTime(s)  → string    // zero-pad minutes and seconds
```

**Button state machine** (implements Requirements 2.3 & 2.5):

```
State: IDLE    → start() → State: RUNNING
State: RUNNING → stop()  → State: PAUSED
State: PAUSED  → start() → State: RUNNING
Any state      → reset() → State: IDLE
```

**DOM targets:** `#timer-display`, `#btn-start`, `#btn-stop`, `#btn-reset`

---

### 3. Todo Module

**Responsibility:** CRUD operations on the Task list.

```
todoModule
  tasks   → Task[]        // in-memory array, source of truth

  init()              → void    // load from storage; render all
  addTask(text)       → void    // validate; push; save; render
  editTask(id, text)  → void    // find by id; update text; save; render
  toggleTask(id)      → void    // find by id; flip done; save; render
  deleteTask(id)      → void    // filter out; save; render
  render()            → void    // clear #task-list; map tasks → DOM nodes
  buildTaskEl(task)   → HTMLLIElement
```

**Task data shape:**

```json
{
  "id": "string (UUID)",
  "text": "string",
  "done": false,
  "createdAt": 1734432000000
}
```

**Task list item DOM structure:**

```
<li data-id="…" class="task-item [done]">
  <input type="checkbox" class="task-check">
  <span class="task-text">…</span>
  <input type="text" class="task-edit-input" hidden>
  <button class="btn-edit">✏️</button>
  <button class="btn-delete">🗑️</button>
</li>
```

The edit flow toggles `hidden` between `span.task-text` and `input.task-edit-input`. Pressing Enter or blurring the edit input confirms (implements Requirements 3.4–3.6).

**DOM targets:** `#task-input`, `#btn-add-task`, `#task-list`

---

### 4. Links Module

**Responsibility:** CRUD operations on the Quick Links list.

```
linksModule
  links   → QuickLink[]    // in-memory array

  init()              → void    // load from storage; render all
  addLink(name, url)  → void    // validate; push; save; render
  deleteLink(id)      → void    // filter out; save; render
  render()            → void    // clear #links-list; map links → DOM nodes
  buildLinkEl(link)   → HTMLDivElement
  isValidUrl(url)     → boolean // try { new URL(url) } catch { return false }
```

**QuickLink data shape:**

```json
{
  "id": "string (UUID)",
  "name": "string",
  "url": "string (absolute URL)"
}
```

**Link item DOM structure:**

```
<div class="link-item" data-id="…">
  <a href="…" target="_blank" rel="noopener noreferrer" class="link-btn">🔗 Name</a>
  <button class="btn-delete-link">✕</button>
</div>
```

**DOM targets:** `#link-name`, `#link-url`, `#btn-add-link`, `#links-list`

---

### 5. Storage Module

**Responsibility:** Isolate all `localStorage` access behind a safe wrapper (implements Requirement 5.4).

```
storageModule
  KEYS = { TASKS: "tld_tasks", LINKS: "tld_links" }

  get(key)        → any     // JSON.parse(localStorage.getItem(key)) || []
                             // wrapped in try/catch; returns [] on error
  set(key, value) → void    // localStorage.setItem(key, JSON.stringify(value))
                             // wrapped in try/catch; silently swallows errors
```

---

## Data Models

### localStorage Keys

| Key | Type | Contents |
|---|---|---|
| `tld_tasks` | `Task[]` | Array of all Task objects |
| `tld_links` | `QuickLink[]` | Array of all QuickLink objects |

Both keys hold JSON-serialised arrays. An absent key is treated the same as an empty array.

---

## Error Handling

| Scenario | Handling |
|---|---|
| `localStorage` unavailable (private browsing, quota exceeded) | `try/catch` in Storage Module; app continues with in-memory state only |
| JSON parse error on load | `catch` returns `[]`; user sees empty list (no crash) |
| Empty task text on add | Input trimmed; submission silently ignored |
| Empty/invalid URL on add link | `isValidUrl()` returns `false`; submission silently ignored |
| Empty name on add link | Checked before `isValidUrl()`; submission silently ignored |
| Edit confirmed with empty text | Edit input trimmed; original text restored (no save) |
| Timer already running when Start clicked | Button is `disabled` while `RUNNING`; click cannot fire |

---

## Visual Design

### Colour Palette (CSS custom properties)

```css
--bg-page:       #0f172a   /* dark navy background */
--bg-card:       #1e293b   /* card surface */
--bg-card-hover: #273449   /* subtle hover lift */
--accent:        #6366f1   /* indigo accent (buttons, links) */
--accent-hover:  #4f46e5
--text-primary:  #f1f5f9
--text-secondary:#94a3b8
--text-muted:    #64748b
--success:       #22c55e   /* done-task checkmark */
--danger:        #ef4444   /* delete buttons */
--border:        #334155
```

### Typography

- Font stack: `'Inter', 'Segoe UI', system-ui, sans-serif`  
- Base size: `16px`; headings scale via `clamp()`  
- Clock display: `font-size: clamp(2.5rem, 6vw, 4rem); font-variant-numeric: tabular-nums`

### Animation

- Card entrance: `fade-in` + `translateY(8px → 0)` on load, `200ms ease-out`  
- Timer ring: CSS `conic-gradient` updated every second to show progress arc  
- Done-task strikethrough: `text-decoration` transition `300ms`  
- All transitions respect `@media (prefers-reduced-motion: reduce)` — animations are set to `0ms duration` and the timer ring gradient is hidden (implements Requirement 6.5)

---

## File Structure

```
/
├── index.html          ← semantic HTML5 skeleton; no inline scripts or styles
├── css/
│   └── style.css       ← all styles; CSS custom properties; responsive grid
└── js/
    └── app.js          ← all logic, split into labelled module sections:
                           // === STORAGE MODULE ===
                           // === CLOCK MODULE ===
                           // === TIMER MODULE ===
                           // === TODO MODULE ===
                           // === LINKS MODULE ===
                           // === INIT ===
```

---

## Testing Strategy

No automated test framework is required (NFR-1). Testing is manual and checklist-based:

| Area | Checks |
|---|---|
| Clock | Greeting updates at the four hour boundaries; time advances each second |
| Timer | Start/Stop/Reset state machine; button enabled/disabled states; completion notification at 00:00 |
| To-Do | Add with Enter and button; empty-text rejection; edit in-place; toggle done; delete; persistence across page reload |
| Quick Links | Add valid URL; reject empty name/URL; reject malformed URL; open in new tab; delete; persistence across page reload |
| Storage error | Simulate by overriding `localStorage.setItem` to throw; app must not crash |
| Responsive | Verify layout at 320 px, 768 px, 1280 px, 1920 px viewport widths |
| Reduced motion | Enable `prefers-reduced-motion` in OS/browser; confirm animations are suppressed |

---

## Correctness Properties

### Property 1: Storage Round-Trip Integrity

**Validates: Requirements 5.1, 5.2, 5.3**

For any sequence of Task CRUD operations, the array read back from `localStorage` after a page reload must equal the last in-memory array written. For all mutation sequences, `load(save(apply(mutations, [])))` equals `apply(mutations, [])`.

Tested manually by performing add, edit, toggle, and delete operations and verifying the restored list after a hard reload matches the state before reload.

> **Note on property-based testing:** All other modules (Clock, Timer rendering, Links, DOM mutations) are side-effect-driven and do not have algebraic invariants suited to generative testing. The manual checklist in the Testing Strategy section covers example, edge-case, and integration verification for those areas.
