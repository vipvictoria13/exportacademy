/*
  # Optimize Favorites RLS Performance

  This migration optimizes the RLS policies on favorites table to prevent
  re-evaluation of auth.uid() for each row.

  ## Changes
  - Replace `auth.uid()` with `(select auth.uid())` in all policies
  - Improves query performance at scale

  ## Security
  - No security changes - policies remain functionally identical
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can insert own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can delete own favorites" ON favorites;

-- Recreate policies with optimized auth function calls
CREATE POLICY "Users can view own favorites"
  ON favorites
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own favorites"
  ON favorites
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites
  FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);