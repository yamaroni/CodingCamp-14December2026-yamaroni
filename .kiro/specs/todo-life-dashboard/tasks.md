# Implementation Plan: Todo List Life Dashboard

## Overview

Build the Todo List Life Dashboard as three files (`index.html`, `css/style.css`, `js/app.js`) using only HTML, CSS, and vanilla JavaScript. Tasks follow the module breakdown in the design: file scaffold → Storage → Clock → Timer → Todo → Links → bootstrap init → CSS theme/layout → verification.

## Tasks

- [x] 1. Set up project file structure
  - [x] 1.1. Create `index.html` with semantic HTML5 boilerplate, `<link>` to `css/style.css`, and `<script defer>` pointing to `js/app.js`
    _Requirements: 6.1_
  - [x] 1.2. Create `css/style.css` with the CSS custom-property colour palette defined on `:root` and a minimal reset
    _Requirements: 6.1, 6.3_
  - [x] 1.3. Create `js/app.js` with the six labelled section comments (`=== STORAGE MODULE ===`, `=== CLOCK MODULE ===`, `=== TIMER MODULE ===`, `=== TODO MODULE ===`, `=== LINKS MODULE ===`, `=== INIT ===`)
    _Requirements: 6.1_

- [x] 2. Implement Storage Module
  - [x] 2.1. Define `KEYS` constant with `TASKS: "tld_tasks"` and `LINKS: "tld_links"`
    _Requirements: 5.1_
  - [x] 2.2. Implement `storageModule.get(key)` — `JSON.parse(localStorage.getItem(key))` in a `try/catch`, returning `[]` on any error
    _Requirements: 5.3, 5.4_
  - [x] 2.3. Implement `storageModule.set(key, value)` — `localStorage.setItem(key, JSON.stringify(value))` in a `try/catch`, silently swallowing errors
    _Requirements: 5.2, 5.4_

- [x] 3. Implement Clock Module
  - [x] 3.1. Implement `clockModule.getGreeting(h)` mapping hours 5–11 → "Good Morning ☀️", 12–17 → "Good Afternoon 🌤️", 18–20 → "Good Evening 🌆", 21–23 and 0–4 → "Good Night 🌙"
    _Requirements: 1.3, 1.4, 1.5, 1.6_
  - [x] 3.2. Implement `clockModule.formatTime(d)` returning `HH:MM:SS` using zero-padded `String.padStart`
    _Requirements: 1.1_
  - [x] 3.3. Implement `clockModule.formatDate(d)` returning the full weekday, month name, day, and year using `Intl.DateTimeFormat`
    _Requirements: 1.2_
  - [x] 3.4. Implement `clockModule.tick()` — reads `new Date()`, calls `getGreeting`, `formatTime`, and `formatDate`, then sets `#greeting`, `#clock`, and `#date` `textContent`
    _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_
  - [x] 3.5. Implement `clockModule.start()` — calls `tick()` once immediately, then `setInterval(tick, 1000)`
    _Requirements: 1.1_
  - [x] 3.6. Add the Greeting/Clock section to `index.html`: `<section class="card section-clock">` containing `#greeting`, `#clock`, `#date`
    _Requirements: 1.1, 1.2, 6.2_

- [ ] 4. Implement Timer Module
  - [x] 4.1. Define `TOTAL_SECONDS = 1500`, `remaining`, and `intervalId` module-level variables; initialise `remaining = TOTAL_SECONDS`
    _Requirements: 2.1_
  - [x] 4.2. Implement `timerModule.formatTime(s)` — zero-pads minutes and seconds to two digits
    _Requirements: 2.1_
  - [x] 4.3. Implement `timerModule.updateDisplay()` — formats `remaining`, sets `#timer-display` textContent, and updates the `conic-gradient` CSS variable on the timer ring
    _Requirements: 2.1_
  - [x] 4.4. Implement `timerModule.start()` — `setInterval(tick, 1000)`; disables `#btn-start`, enables `#btn-stop`
    _Requirements: 2.2, 2.3_
  - [x] 4.5. Implement `timerModule.stop()` — `clearInterval`; enables `#btn-start`, disables `#btn-stop`
    _Requirements: 2.4, 2.5_
  - [x] 4.6. Implement `timerModule.reset()` — calls `stop()`, sets `remaining = TOTAL_SECONDS`, calls `updateDisplay()`
    _Requirements: 2.6_
  - [-] 4.7. Implement `timerModule.tick()` — decrements `remaining`, calls `updateDisplay()`; when `remaining === 0` calls `onComplete()`
    _Requirements: 2.2_
  - [~] 4.8. Implement `timerModule.onComplete()` — calls `stop()`; adds `.timer-complete` CSS class for a visual flash; plays a short beep via the Web Audio API; shows a "Session complete!" status message
    _Requirements: 2.7_
  - [~] 4.9. Implement `timerModule.init()` — calls `reset()` to set initial display; wires click events on `#btn-start`, `#btn-stop`, `#btn-reset`
    _Requirements: 2.1, 2.2, 2.4, 2.6_
  - [~] 4.10. Add the Focus Timer section to `index.html`: `<section class="card section-timer">` containing `.timer-ring`, `#timer-display`, `#btn-start`, `#btn-stop`, `#btn-reset`
    _Requirements: 2.1, 6.2_

- [ ] 5. Implement Todo Module
  - [ ] 5.1. Implement `todoModule.init()` — reads `storageModule.get(KEYS.TASKS)` into `tasks`, calls `render()`
    _Requirements: 3.9, 5.3_
  - [ ] 5.2. Implement `todoModule.addTask(text)` — trims input; ignores if empty; constructs Task (`id`, `text`, `done: false`, `createdAt: Date.now()`); pushes to `tasks`; saves; calls `render()`
    _Requirements: 3.2, 3.3, 5.2_
  - [ ] 5.3. Implement `todoModule.toggleTask(id)` — finds task by id, flips `done`, saves, calls `render()`
    _Requirements: 3.7, 5.2_
  - [ ] 5.4. Implement `todoModule.deleteTask(id)` — filters out the task, saves, calls `render()`
    _Requirements: 3.8, 5.2_
  - [ ] 5.5. Implement `todoModule.editTask(id, text)` — trims text; if empty, restores original without saving; otherwise updates task text, saves, calls `render()`
    _Requirements: 3.5, 3.6, 5.2_
  - [ ] 5.6. Implement `todoModule.buildTaskEl(task)` — creates `<li>` with checkbox, `<span class="task-text">`, hidden edit `<input>`, Edit button, and Delete button; wires toggle, edit-open, edit-confirm (Enter/blur), and delete events
    _Requirements: 3.4, 3.5, 3.6, 3.7, 3.8_
  - [ ] 5.7. Implement `todoModule.render()` — clears `#task-list`; maps `tasks` through `buildTaskEl`, appending each `<li>`; applies `.done` class to completed tasks
    _Requirements: 3.7, 3.9_
  - [ ] 5.8. Add the To-Do section to `index.html`: `<section class="card section-todo">` containing `#task-input`, `#btn-add-task`, `#task-list`; wire `keydown` Enter on `#task-input`
    _Requirements: 3.1, 3.2, 6.2_

- [ ] 6. Implement Links Module
  - [ ] 6.1. Implement `linksModule.isValidUrl(url)` — `try { new URL(url); return true; } catch { return false; }`
    _Requirements: 4.2, 4.3_
  - [ ] 6.2. Implement `linksModule.init()` — reads `storageModule.get(KEYS.LINKS)` into `links`, calls `render()`
    _Requirements: 4.6, 5.3_
  - [ ] 6.3. Implement `linksModule.addLink(name, url)` — trims both; ignores if name empty or `isValidUrl` false; constructs QuickLink (`id`, `name`, `url`); pushes to `links`; saves; calls `render()`
    _Requirements: 4.2, 4.3, 5.2_
  - [ ] 6.4. Implement `linksModule.deleteLink(id)` — filters out the link, saves, calls `render()`
    _Requirements: 4.5, 5.2_
  - [ ] 6.5. Implement `linksModule.buildLinkEl(link)` — creates `<div class="link-item">` with an `<a target="_blank" rel="noopener noreferrer">` and a delete button; wires delete click
    _Requirements: 4.4, 4.5_
  - [ ] 6.6. Implement `linksModule.render()` — clears `#links-list`; maps `links` through `buildLinkEl`, appending each element
    _Requirements: 4.6_
  - [ ] 6.7. Add the Quick Links section to `index.html`: `<section class="card section-links">` containing `#link-name`, `#link-url`, `#btn-add-link`, `#links-list`
    _Requirements: 4.1, 6.2_

- [ ] 7. Wire init bootstrap
  - [ ] 7.1. Add a `DOMContentLoaded` listener in `js/app.js` that calls `clockModule.start()`, `timerModule.init()`, `todoModule.init()`, and `linksModule.init()` in sequence
    _Requirements: 1.1, 2.1, 3.9, 4.6_

- [ ] 8. Implement CSS layout and visual theme
  - [ ] 8.1. Implement the CSS Grid page layout: `section-clock` and `section-links` spanning full width; `section-timer` and `section-todo` in two equal columns; collapse to single column at `max-width: 767px`
    _Requirements: 6.2, 6.4_
  - [ ] 8.2. Style the clock section: oversized tabular-nums time display using `clamp(2.5rem, 6vw, 4rem)`; subdued secondary colour for date and greeting
    _Requirements: 6.3_
  - [ ] 8.3. Style the timer section: circular `.timer-ring` using `conic-gradient` driven by a CSS variable; large `#timer-display`; button group for Start/Stop/Reset
    _Requirements: 6.3_
  - [ ] 8.4. Style the to-do section: task list items with checkbox, text, and action buttons aligned in a flex row; `.done` class adds `text-decoration: line-through` with a `300ms` transition
    _Requirements: 6.3_
  - [ ] 8.5. Style the quick-links section: `.link-item` flex row with link anchor and delete button; link buttons use accent background colour
    _Requirements: 6.3_
  - [ ] 8.6. Add `@media (prefers-reduced-motion: reduce)` block — set all `transition-duration` and `animation-duration` values to `0ms`; hide the timer `conic-gradient` ring
    _Requirements: 6.5_
  - [ ] 8.7. Add `.card` entrance animation (`fade-in` + `translateY(8px → 0)`, `200ms ease-out`) applied on page load; ensure it is suppressed by the reduced-motion block added in 8.6
    _Requirements: 6.3, 6.5_

- [ ] 9. Cross-browser and responsive verification
  - [ ] 9.1. Open `index.html` in Chrome, Firefox, Edge, and Safari; confirm all four sections render and function without errors
    _Requirements: 6.1_
  - [ ] 9.2. Resize the viewport to 320 px, 768 px, 1280 px, and 1920 px; confirm the grid collapses and content remains readable at each size
    _Requirements: 6.4_
  - [ ] 9.3. Add tasks and quick links, reload the page, confirm Local Storage restores all items in creation order
    _Requirements: 3.9, 4.6, 5.3_
  - [ ] 9.4.* Simulate a `localStorage` write failure (override `setItem` to throw in DevTools); confirm the app continues without an unhandled exception
    _Requirements: 5.4_

## Notes

- Task 9.4 is optional (marked `*`). It is a defensive edge-case check that requires DevTools access; skip in automated contexts.
- All tasks assume the three-file structure from Requirement 6.1. Do not add additional CSS or JS files.
- `crypto.randomUUID()` is available in all modern browsers; the fallback `String(Date.now()) + Math.random()` covers any edge case.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "4.9", "4.10", "5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6", "6.7"] },
    { "id": 3, "tasks": ["7.1"] },
    { "id": 4, "tasks": ["8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7"] },
    { "id": 5, "tasks": ["9.1", "9.2", "9.3", "9.4"] }
  ]
}
```
