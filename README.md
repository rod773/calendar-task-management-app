# 📅 Monthly Task Calendar (2026)

A monthly task management calendar built with **Next.js 15** and **TypeScript**. Click any day to add, view, or delete tasks — all data persists in your browser's localStorage.

---

## 🚀 Live Demo

**Production:** https://calendartaskmanagementapp.vercel.app

---

## 🧱 Project Structure

```
├── app/
│   ├── globals.css       # All global styles
│   ├── layout.tsx        # Root HTML layout & metadata
│   └── page.tsx          # Main page — wires all components together
├── components/
│   ├── CalendarDay.tsx       # Single day cell in the grid
│   ├── CalendarGrid.tsx      # Weekday headers + 6-week grid + TaskModal
│   ├── MonthNavigation.tsx   # Previous/next month and "Today" button
│   ├── TaskModal.tsx         # Modal overlay for a specific day's tasks
│   └── TodayPanel.tsx        # Today's tasks overview + quick-add input
├── lib/
│   ├── constants.ts      # Month names, weekdays, utility functions
│   ├── storage.ts        # localStorage load/save with sample data seeding
│   ├── types.ts          # TypeScript interfaces (Task, TasksByDate, etc.)
│   └── useCalendar.ts    # Custom React hook — all calendar state & logic
├── package.json
├── tsconfig.json
├── next.config.mjs
└── yarn.lock
```

---

## 🧩 Features

| Feature | Description |
|---------|-------------|
| **Monthly calendar grid** | Shows 6 weeks (42 cells) with previous/next month overflow days |
| **Today's highlight** | Current day is highlighted with a yellow badge |
| **Month navigation** | ← → arrows to flip months, "Today" button to jump back |
| **Today's tasks panel** | Quick overview of all tasks for the current day |
| **Quick-add task** | Add a task to today without opening the modal |
| **Day detail modal** | Click any day to view, add, or delete tasks for that date |
| **Task time support** | Optional time field for each task |
| **Auto-save** | All changes persist immediately to `localStorage` |
| **Sample data** | First visit is seeded with example tasks for today, tomorrow, and next week |

---

## 🧠 Architecture

### Custom Hook: `useCalendar` (`lib/useCalendar.ts`)

The central state manager. It holds:
- **`year` / `month`** — current view position
- **`tasks`** — `Record<string, Task[]>` keyed by `YYYY-MM-DD`
- **`calendarDays`** — derived array of 42 `CalendarDayInfo` objects computed from `year` + `month`

Returns action functions: `goToPrevMonth`, `goToNextMonth`, `goToToday`, `addTask`, `deleteTask`.

### Data Persistence (`lib/storage.ts`)

- Reads/writes a JSON blob under `localStorage` key `monthlyTaskCalendar2026`
- On first load (no saved data), seeds the calendar with 3 sample days

### Component Tree

```
<Home>                     (app/page.tsx)
  ├── <TodayPanel>         — Quick-add & today's tasks list
  ├── <MonthNavigation>    — Prev / month label / Next / Today
  └── <CalendarGrid>       — Weekday row + grid of CalendarDay cells
       ├── <CalendarDay>   — Single cell: day number + up to 2 task pills
       └── <TaskModal>     — Overlay: add task form + task list with delete
```

---

## 🛠️ Getting Started

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Production build
yarn build

# Start production server
yarn start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment

### Vercel (current)

Push to the `master` branch on GitHub — the project is linked to Vercel and auto-deploys.

### Manual deploy

```bash
npx vercel --prod
```

---

## 📦 Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **CSS** (plain global stylesheet, no framework)
- **localStorage** for persistence
