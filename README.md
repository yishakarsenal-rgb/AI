# AI Midterm Exam Prep

A comprehensive, interactive study platform for the **Artificial Intelligence** midterm exam covering **Chapter 1: Introduction to AI** and **Chapter 2: Intelligent Agents**. Built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

---

## ✨ Features

### 📚 Study Notes (2 Chapters, 14 Sections)

- **Chapter 1 — Introduction to AI** (7 sections)
  - Intelligence vs. AI, History & Foundations, Natural vs. Artificial Intelligence
  - AI Advocators & Four Approaches, Types of AI (Functionality & Capability)
  - Areas & Applications, Expert Systems vs. Machine Learning
- **Chapter 2 — Intelligent Agents** (7 sections)
  - Turing Test & Agent Basics, PEAS Framework, Environment Properties
  - Rationality & Bounded Rationality, 8 Agent Types (Table-Driven → Hierarchical)

Each section includes: structured blocks, comparison tables, timelines, code snippets, and **key takeaways** for quick review.

### 🎯 Practice Quiz Engine (160 Questions Total)

| Chapter | True/False | Multiple Choice | Fill-in-the-Blank | **Total** |
| ------- | ---------- | --------------- | ----------------- | --------- |
| Ch. 1   | 30         | 40              | 10                | **80**    |
| Ch. 2   | 30         | 40              | 10                | **80**    |

**Question Features:**

- **Instant feedback** in Practice mode with detailed explanations
- **Exam Simulator** mode with timer and deferred grading
- **Fill-in-the-blank** with fuzzy matching (accepted variants)
- **Question flagging** for review
- **Filtering** by type (TF / MCQ / Fill) and status (unanswered / incorrect / flagged)
- **Two view modes**: Focus (1-by-1 with navigator) or List (all questions)

### 💾 Persistent Progress

- Dark/Light theme preference
- Reviewed section checkmarks per chapter
- Quiz answers, flags, fill drafts, and mode state
- All saved to `localStorage` — survives browser restarts

### 🎨 Polished UI/UX

- Responsive design (mobile → desktop)
- Dark mode with system preference detection
- Accessible color contrasts, focus states, keyboard navigation
- Print-friendly styles for offline study

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
ai-exam-prep/
├── public/                 # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css     # Tailwind + custom styles
│   │   ├── layout.tsx      # Root layout, font, theme setup
│   │   └── page.tsx        # Entry point → MainApp
│   ├── components/
│   │   ├── Icons.tsx       # Inline SVG icons (tree-shakable)
│   │   ├── MainApp.tsx     # Orchestrates state, persistence, routing
│   │   ├── Navbar.tsx      # Chapter/view/theme toggle + progress
│   │   ├── OverviewBanner.tsx  # Chapter cards + stats + quick nav
│   │   ├── StudyNotes.tsx  # Render sections, tables, timelines, takeaways
│   │   └── QuizEngine.tsx  # Full quiz logic (practice/exam, filters, navigator)
│   └── data/
│       ├── chapters.ts     # Chapter content (sections, tables, timeline, takeaways)
│       ├── questions.ts    # Type definitions (QuizQuestion, TF, MCQ, Fill)
│       ├── questions-ch1.ts # 80 Ch.1 questions with explanations
│       └── questions-ch2.ts # 80 Ch.2 questions with explanations
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── postcss.config.js
```

---

## 🛠 Tech Stack

| Layer     | Technology                          |
| --------- | ----------------------------------- |
| Framework | **Next.js 14** (App Router)         |
| Language  | **TypeScript** (strict mode)        |
| UI        | **React 18** + **Tailwind CSS 3.4** |
| State     | React hooks + `localStorage`        |
| Icons     | Custom inline SVGs (zero deps)      |
| Linting   | ESLint (Next.js config)             |

---

## 📖 Content Overview

### Chapter 1 — Introduction to AI

| Section | Key Topics                                                                                    |
| ------- | --------------------------------------------------------------------------------------------- |
| 1.1     | Intelligence definition, AI definition, intelligent behavior, why study AI                    |
| 1.2     | Interdisciplinary foundations (Philosophy → CS), timeline 1943–1995                           |
| 1.3     | AI vs. NI comparison tables (permanence, creativity, cost, sensory)                           |
| 1.4     | Strong/Weak AI, 4 Goals, 2×2 Approaches (Humanistic vs. Rationalist)                          |
| 1.5     | 4 Functionality types (Reactive → Self-Aware), 3 Capability types (ANI/AGI/ASI)               |
| 1.6     | 7 AI areas, 4 industry application domains, $40B investment stat                              |
| 1.7     | Expert Systems vs. ML (Declarative vs. Procedural), 3 driving forces (Data, GPUs, Algorithms) |

### Chapter 2 — Intelligent Agents

| Section | Key Topics                                                                                  |
| ------- | ------------------------------------------------------------------------------------------- |
| 2.1     | Turing Test (4 capabilities), IA definition, percepts/actions, agent function f:P\*→A       |
| 2.2     | PEAS framework, Taxi driver example, 5 application agents table                             |
| 2.3     | 6 Environment dimensions, 6-environment property matrix                                     |
| 2.4     | Rationality ≠ Omniscience, Bounded Rationality (Simon 1957), Agent = Architecture + Program |
| 2.5     | All 8 agent types with pseudocode, comparison table, examples                               |

---

## 🎮 Quiz Engine Deep Dive

### Practice Mode (Default)

- Answer TF/MCQ → instant correct/incorrect feedback
- Fill-in-blank → type answer → click **Check** (Enter key works)
- Explanation revealed immediately
- Progress stats update live by type

### Exam Simulator Mode

- Timer starts on mode switch
- No instant feedback — all answers hidden
- Fill drafts auto-saved
- Click **Submit & Grade Exam** → full scorecard with breakdown
- Review mistakes using **Incorrect** filter

### Question Navigator (Focus Mode)

- 8×10 grid palette (up to 80 questions)
- Color coding: 🟢 Correct, 🔴 Incorrect, 🔵 Answered, 🟡 Flagged, ⚪ Unanswered
- Click any cell to jump, ring highlight on current
- Sticky sidebar on desktop

### Filters & Controls

- **Type**: All / True-False (30) / Multiple Choice (40) / Fill-in-Blank (10)
- **Status**: All / Unanswered / Incorrect / Flagged
- **View**: Focus (1-by-1) / List (all expanded)
- **Reset**: Two-click confirmation (clears answers, flags, drafts, timer)

---

## 🌙 Theming

- **Light** (default) / **Dark** mode toggle in navbar
- Persists to `localStorage` (`theme: 'light' | 'dark'`)
- Falls back to `prefers-color-scheme` on first visit
- Applies `dark` class on `<html>` for Tailwind `dark:` variants

---

## 💾 Data Persistence Schema

```typescript
interface StoredProgress {
  theme: "light" | "dark";
  reviewedSections: Record<1 | 2, string[]>; // section IDs checked off
  quizState: Record<1 | 2, ChapterQuizState>; // answers, flags, fill drafts, mode
}
```

Key: `ai-midterm-prep-v1`

---

## 🧪 Development

```bash
# Lint
npm run lint

# Type-check
npx tsc --noEmit
```

---

## 📝 License

Private project for **Unity University — Dept. of Computer Science — Intro to AI ** exam preparation.

---

## 🤝 Acknowledgments

- Course material: **Unity University — Intro to AI **
- Framework: **Next.js**, **React**, **Tailwind CSS**
- Icons: Custom inline SVGs inspired by Heroicons
