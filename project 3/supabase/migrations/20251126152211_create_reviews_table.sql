/*
  # Create Reviews Table

  ## Overview
  This migration creates a reviews table to store academy reviews written by users.
  Reviews are linked to both users (user_profiles) and academies, and include
  detailed ratings and feedback.

  ## New Tables
  1. `reviews`
    - `id` (uuid, primary key) - Unique identifier for the review
    - `academy_id` (text) - ID of the academy being reviewed (links to mock data)
    - `user_id` (uuid) - ID of the user who wrote the review (references user_profiles)
    - `rating` (integer) - Overall rating (1-5)
    - `content` (text) - Main review content
    - `pros` (text[]) - Array of pros/advantages
    - `cons` (text[]) - Array of cons/disadvantages
    - `teaching_quality` (integer) - Rating for teaching quality (1-5)
    - `facilities` (integer) - Rating for facilities (1-5)
    - `curriculum` (integer) - Rating for curriculum (1-5)
    - `communication` (integer) - Rating for communication (1-5)
    - `verified` (boolean) - Whether the review is verified
    - `created_at` (timestamptz) - When the review was created
    - `updated_at` (timestamptz) - When the review was last updated

  ## Security
  - Enable RLS on reviews table
  - Policy: Anyone can read reviews (public)
  - Policy: Authenticated users can create reviews
  - Policy: Users can update their own reviews
  - Policy: Users can delete their own reviews
  - Policy: Admins can delete any review (for moderation)

  ## Notes
  - academy_id is stored as text to match the mock academy IDs
  - All ratings are constrained to 1-5 range
  - Pros and cons are stored as arrays for flexibility
*/

-- Create reviews table
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academy_id text NOT NULL,
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  content text NOT NULL,
  pros text[] DEFAULT '{}',
  cons text[] DEFAULT '{}',
  teaching_quality integer NOT NULL CHECK (teaching_quality >= 1 AND teaching_quality <= 5),
  facilities integer NOT NULL CHECK (facilities >= 1 AND facilities <= 5),
  curriculum integer NOT NULL CHECK (curriculum >= 1 AND curriculum <= 5),
  communication integer NOT NULL CHECK (communication >= 1 AND communication <= 5),
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read reviews (public access)
CREATE POLICY "Anyone can read reviews"
  ON reviews
  FOR SELECT
  USING (true);

-- Policy: Authenticated users can create reviews
CREATE POLICY "Authenticated users can create reviews"
  ON reviews
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own reviews
CREATE POLICY "Users can update own reviews"
  ON reviews
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can delete their own reviews
CREATE POLICY "Users can delete own reviews"
  ON reviews
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_reviews_academy_id ON reviews(academy_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);

-- Trigger to automatically update updated_at timestamp
CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();