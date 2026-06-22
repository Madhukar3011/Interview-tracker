# AI Interview Preparation Tracker

Full-featured React portfolio project to **crack real-world tech interviews** — DSA, JavaScript, Python, Java, React, System Design, and HR rounds.

## Features

| Feature | Description |
|---------|-------------|
| **7 Skill Tracks** | DSA, JavaScript, Python, Java, React, System Design, HR/Behavioral |
| **AI Questions** | Sarvam AI generates real interview questions (with curated fallback) |
| **AI Answer Evaluation** | Submit answers → get score (1-10), strengths, improvements, model answer |
| **Practice Mode** | Random questions per skill with instant AI feedback |
| **Mock Interview** | 45-min timer + question bank + slide-in panels |
| **Interview Journal** | Log every round — company, result, notes |
| **Company Tracker** | Track applications and interview stages |
| **12-Week Roadmap** | Step-by-step plan to crack interviews |
| **Bookmarks** | Save hard questions for revision |
| **Study Streak** | Daily consistency tracking |
| **Progress Bars** | Skill-wise progress with animations |

## Tech Stack

React 19 · Vite 8 · Tailwind CSS 4 · DaisyUI 5 · Framer Motion · Sarvam AI · React Router

## Getting Started

```bash
cd interview-tracker
npm install
npm run dev
```

## AI Setup

Your Sarvam API key is in `.env` (not committed to git):

```env
VITE_SARVAM_API_KEY=your_key_here
VITE_AI_PROVIDER=sarvam
```

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Dashboard — progress, checklist, weekly plan |
| `/practice` | Answer questions + AI scoring |
| `/interview` | Timed mock interview |
| `/roadmap` | 12-week crack plan |
| `/journal` | Interview round log |
| `/companies` | Application tracker |
| `/bookmarks` | Saved questions |
| `/settings` | Theme & stats |

## Real Interview Workflow

1. **Follow the Roadmap** — 12-week structured plan
2. **Daily Checklist** — warm-up, study, practice, review
3. **Practice Mode** — answer + get AI feedback daily
4. **Mock Interview** — timed sessions before real interviews
5. **Journal** — log every round immediately after
6. **Bookmark** — weak questions for revision
7. **Company Tracker** — manage applications

## Security Note

Never commit `.env` to git. Rotate your API key if exposed publicly.
