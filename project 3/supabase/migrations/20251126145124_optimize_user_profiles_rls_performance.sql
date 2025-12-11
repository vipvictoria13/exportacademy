/*
  # Optimize User Profiles RLS Performance

  This migration optimizes the RLS policies on user_profiles to prevent
  re-evaluation of auth.uid() for each row, which causes performance issues at scale.

  ## Changes
  - Replace `auth.uid()` with `(select auth.uid())` in all policies
  - This caches the auth function result instead of calling it for every row
  - Significantly improves query performance at scale

  ## Security
  - No security changes - policies remain functionally identical
  - Only performance optimization
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Service role full access" ON user_profiles;

-- Recreate policies with optimized auth function calls
CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

CREATE POLICY "Service role full access"
  ON user_profiles
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);