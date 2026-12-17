# Requirements Document

## Introduction

The **Todo List Life Dashboard** is a standalone, client-side web application built with HTML, CSS, and vanilla JavaScript. It provides a personal productivity hub in a single browser tab, combining a live greeting with time/date display, a Pomodoro-style focus timer, a persistent to-do list, and a quick-access link launcher. All data is stored exclusively in the browser's Local Storage — no backend, no build step, no frameworks.

The project is structured as:

```
/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Glossary

| Term | Definition |
|------|------------|
| **Dashboard** | The single-page web application described in this document |
| **Focus Timer** | A countdown timer preset to 25 minutes (Pomodoro technique) |
| **Task** | A single to-do item with a text description, completion state, and unique identifier |
| **Quick Link** | A user-defined shortcut button that opens a URL in a new browser tab |
| **Local Storage** | The browser's `localStorage` Web API used for client-side data persistence |
| **Greeting** | A time-sensitive salutation shown to the user (e.g., "Good Morning") |
| **Active Timer** | A Focus Timer that is currently counting down |
| **Completed Task** | A Task whose done flag is `true` |

---

## Requirements

### Requirement 1: Greeting and Live Clock

**User Story:** As a user, I want to see a personalised greeting, the current time, and today's date at a glance so that I am immediately oriented when I open the dashboard.

#### Acceptance Criteria

1.1 THE Dashboard SHALL display the current time in HH:MM:SS format, updating every second.

1.2 THE Dashboard SHALL display the current date in a human-readable format (e.g., "Thursday, December 17, 2026").

1.3 WHEN the current local hour is between 05:00 and 11:59, THE Dashboard SHALL display the greeting "Good Morning ☀️".

1.4 WHEN the current local hour is between 12:00 and 17:59, THE Dashboard SHALL display the greeting "Good Afternoon 🌤️".

1.5 WHEN the current local hour is between 18:00 and 20:59, THE Dashboard SHALL display the greeting "Good Evening 🌆".

1.6 WHEN the current local hour is between 21:00 and 04:59, THE Dashboard SHALL display the greeting "Good Night 🌙".

---

### Requirement 2: Focus Timer

**User Story:** As a user, I want a 25-minute countdown timer with start, stop, and reset controls so that I can manage focused work sessions without leaving the dashboard.

#### Acceptance Criteria

2.1 THE Dashboard SHALL initialise the Focus Timer display to 25:00 when the page loads.

2.2 WHEN the user clicks the Start button, THE Dashboard SHALL begin counting down from the current timer value one second at a time.

2.3 WHILE the Focus Timer is Active, THE Dashboard SHALL disable the Start button and enable the Stop button.

2.4 WHEN the user clicks the Stop button, THE Dashboard SHALL pause the countdown and retain the remaining time.

2.5 WHILE the Focus Timer is paused, THE Dashboard SHALL enable the Start button and disable the Stop button.

2.6 WHEN the user clicks the Reset button, THE Dashboard SHALL stop the countdown and restore the timer display to 25:00.

2.7 WHEN the Focus Timer countdown reaches 00:00, THE Dashboard SHALL stop automatically and display a visual or audio notification to the user.

---

### Requirement 3: To-Do List

**User Story:** As a user, I want to add, edit, complete, and delete tasks, with all changes saved automatically, so that my to-do list survives page refreshes.

#### Acceptance Criteria

3.1 THE Dashboard SHALL provide an input field and an Add button for entering new tasks.

3.2 WHEN the user submits a non-empty task text (via the Add button or pressing Enter), THE Dashboard SHALL append a new Task to the list and save it to Local Storage.

3.3 IF the user submits an empty or whitespace-only task text, THEN THE Dashboard SHALL ignore the submission and not add a Task.

3.4 WHEN the user clicks the Edit control on a Task, THE Dashboard SHALL replace the task text with an editable input pre-filled with the current text.

3.5 WHEN the user confirms an edit with non-empty text, THE Dashboard SHALL update the Task text and save the change to Local Storage.

3.6 IF the user confirms an edit with empty or whitespace-only text, THEN THE Dashboard SHALL discard the edit and restore the original task text.

3.7 WHEN the user clicks the Done/Complete toggle on a Task, THE Dashboard SHALL toggle the Task's completed state and apply a visual strike-through style, then save the state to Local Storage.

3.8 WHEN the user clicks the Delete control on a Task, THE Dashboard SHALL remove the Task from the list and from Local Storage.

3.9 WHEN the Dashboard loads, THE Dashboard SHALL read all persisted Tasks from Local Storage and render them in the order they were created.

---

### Requirement 4: Quick Links

**User Story:** As a user, I want to save and launch favourite website shortcuts directly from the dashboard so that I can navigate to common sites with a single click.

#### Acceptance Criteria

4.1 THE Dashboard SHALL provide a form with Name and URL fields plus an Add Link button for creating Quick Links.

4.2 WHEN the user submits a Quick Link with both a non-empty name and a valid URL, THE Dashboard SHALL add a shortcut button to the Quick Links panel and save it to Local Storage.

4.3 IF the user submits a Quick Link with an empty name or an empty URL, THEN THE Dashboard SHALL ignore the submission and not add a Quick Link.

4.4 WHEN the user clicks a Quick Link button, THE Dashboard SHALL open the saved URL in a new browser tab.

4.5 WHEN the user clicks the Delete control on a Quick Link, THE Dashboard SHALL remove the Quick Link button and delete it from Local Storage.

4.6 WHEN the Dashboard loads, THE Dashboard SHALL read all persisted Quick Links from Local Storage and render them as clickable buttons.

---

### Requirement 5: Data Persistence

**User Story:** As a user, I want all my tasks and quick links to be automatically saved so that I never lose my data between sessions.

#### Acceptance Criteria

5.1 THE Dashboard SHALL use the browser Local Storage API as the sole persistence mechanism for Tasks and Quick Links.

5.2 WHEN any Task or Quick Link is created, updated, or deleted, THE Dashboard SHALL write the updated data set to Local Storage immediately.

5.3 WHEN the Dashboard loads, THE Dashboard SHALL restore all Tasks and Quick Links from Local Storage before rendering any list items.

5.4 IF Local Storage is unavailable or returns a parse error, THEN THE Dashboard SHALL initialise with an empty Task list and empty Quick Links panel without throwing an unhandled exception.

---

### Requirement 6: Layout and Visual Design

**User Story:** As a user, I want a clean, readable, and responsive layout so that the dashboard is comfortable to use on any screen size.

#### Acceptance Criteria

6.1 THE Dashboard SHALL be implemented in a single `index.html` file, one `css/style.css` file, and one `js/app.js` file.

6.2 THE Dashboard SHALL present all four sections (Greeting/Clock, Focus Timer, To-Do List, Quick Links) in a single-page layout without requiring navigation.

6.3 THE Dashboard SHALL apply a consistent visual theme with clear section headings, readable body text, and sufficient colour contrast.

6.4 THE Dashboard SHALL be responsive, adjusting its layout so that content remains readable and usable on screens from 320 px to 1920 px wide.

6.5 WHERE a user's device supports reduced-motion preferences, THE Dashboard SHALL honour the `prefers-reduced-motion` media query and suppress or reduce CSS animations.
