-- ============================================================
-- ESCAVIA: Escape Coding Challenge — Supabase Schema
-- ============================================================
-- Run this SQL in your Supabase Dashboard → SQL Editor
-- This creates the 'teams' table and sets up Row Level Security
-- ============================================================

-- 1. Create the teams table
CREATE TABLE IF NOT EXISTS teams (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_name   TEXT NOT NULL,
  start_time  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  end_time    TIMESTAMPTZ,
  solved      BOOLEAN[] NOT NULL DEFAULT '{false,false,false,false,false,false,false,false}',
  completed   BOOLEAN NOT NULL DEFAULT FALSE,
  violations  INTEGER NOT NULL DEFAULT 0,
  question_set TEXT NOT NULL DEFAULT 'A',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Enable Row Level Security
ALTER TABLE teams ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS policies for anonymous access
-- (This is an event app — all operations are public via anon key)

-- Allow anyone to insert a new team
CREATE POLICY "Allow anonymous insert" ON teams
  FOR INSERT WITH CHECK (true);

-- Allow anyone to read team data
CREATE POLICY "Allow anonymous select" ON teams
  FOR SELECT USING (true);

-- Allow anyone to update team data
CREATE POLICY "Allow anonymous update" ON teams
  FOR UPDATE USING (true) WITH CHECK (true);

-- ============================================================
-- OPTIONAL: Add an index on team_name for faster lookups
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_teams_team_name ON teams (team_name);

-- ============================================================
-- DONE! Your ESCAVIA database is ready.
-- ============================================================
