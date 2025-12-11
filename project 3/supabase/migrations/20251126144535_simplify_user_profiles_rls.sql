/*
  # Simplify User Profiles RLS Policies

  This migration simplifies the RLS policies on user_profiles to prevent recursion issues
  that were causing 500 errors during login.

  ## Changes
  - Drop existing complex RLS policies
  - Create simpler, non-recursive policies for SELECT, INSERT, UPDATE, DELETE
  - Users can read their own profile
  - Users can insert their own profile (id matches auth.uid())
  - Users can update their own profile
  - Service role can do everything (for admin operations)

  ## Security
  - Each policy explicitly checks auth.uid() without recursive subqueries
  - Policies remain restrictive and secure
*/

-- Drop all existing policies
DROP POLICY IF EXISTS "Users and admins can view profiles" ON user_profiles;
DROP POLICY IF EXISTS "Allow profile creation" ON user_profiles;
DROP POLICY IF EXISTS "Users and admins can update profiles" ON user_profiles;
DROP POLICY IF EXISTS "Admins can delete profiles" ON user_profiles;

-- Create simple, non-recursive policies
CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Service role full access"
  ON user_profiles
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);