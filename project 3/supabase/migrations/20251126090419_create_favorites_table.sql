/*
  # Create Favorites Table

  ## Overview
  This migration creates a favorites system where authenticated users can save their preferred academies.

  ## New Tables
  1. `favorites`
    - `id` (uuid, primary key) - Unique identifier for each favorite record
    - `user_id` (uuid, foreign key) - References auth.users(id), the user who saved the favorite
    - `academy_id` (text) - The ID of the academy being favorited
    - `created_at` (timestamptz) - When the favorite was created
    - Composite unique constraint on (user_id, academy_id) to prevent duplicate favorites

  ## Security
  - Enable RLS on favorites table
  - Policy: Users can view their own favorites
  - Policy: Users can insert their own favorites
  - Policy: Users can delete their own favorites
  - Policy: Users cannot update favorites (delete and re-create instead)

  ## Notes
  - The academy_id is stored as text to match the current mock data structure
  - Users can only manage their own favorites through RLS policies
  - Duplicate favorites are prevented at the database level with unique constraint
*/

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  academy_id text NOT NULL,
  created_at timestamptz DEFAULT now(),
  CONSTRAINT unique_user_academy UNIQUE (user_id, academy_id)
);

-- Enable Row Level Security
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own favorites
CREATE POLICY "Users can view own favorites"
  ON favorites
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Users can insert their own favorites
CREATE POLICY "Users can insert own favorites"
  ON favorites
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own favorites
CREATE POLICY "Users can delete own favorites"
  ON favorites
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_academy_id ON favorites(academy_id);
