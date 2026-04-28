# Escavia — Escape Room Coding Challenge

A browser-based competitive coding challenge in escape room format.
Teams race against the clock to solve coding questions.
Each team gets a unique question set to prevent answer sharing.

## Tech Stack
- Frontend: Vanilla HTML, CSS, JavaScript
- Backend: Supabase (PostgreSQL + REST API)
- Hosting: Vercel

## Features
- 5 unique question sets (8 questions each)
- Countdown timer with time-up handling
- One question at a time carousel with progress tracking
- Anti-cheat: tab switch detection, fullscreen enforcement,
  copy/paste blocking, keyboard shortcut blocking
- Violation tracking with auto-termination
- Final clue reveal on completion
- Result page with time taken and violations count

## Setup Instructions

### 1. Supabase Setup
Run this SQL in your Supabase SQL editor:

```sql
CREATE TABLE IF NOT EXISTS teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name TEXT NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,
  solved BOOLEAN[] NOT NULL DEFAULT '{}',
  completed BOOLEAN NOT NULL DEFAULT false,
  violations INTEGER NOT NULL DEFAULT 0,
  question_set TEXT NOT NULL DEFAULT 'A'
);

ALTER TABLE teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_insert" ON teams
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "allow_select" ON teams
  FOR SELECT TO anon USING (true);

CREATE POLICY "allow_update" ON teams
  FOR UPDATE TO anon USING (true);
```

### 2. Deploy to Vercel
- Connect this GitHub repo to Vercel
- No environment variables needed
- Framework preset: Other
- Deploy — done

### 3. Customize Questions
Edit QUESTION_SETS in config.js to change questions.

### 4. Customize Settings
Edit these constants in config.js:
- TIME_LIMIT_MINUTES — challenge duration
- VIOLATION_LIMIT — max violations before termination
- FINAL_CLUE_MESSAGE — message shown when all solved
