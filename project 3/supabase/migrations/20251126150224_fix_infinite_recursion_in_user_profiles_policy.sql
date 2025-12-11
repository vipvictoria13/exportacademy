/*
  # Fix Infinite Recursion in User Profiles RLS Policy

  ## Problem
  The "Users can view own profile" policy causes infinite recursion because it queries
  the user_profiles table within its own policy check (to determine if user is admin).

  ## Solution
  Use auth.jwt() to check user_type from JWT metadata instead of querying the table.
  This breaks the recursive loop while maintaining the same security model.

  ## Changes
  - Drop and recreate "Users can view own profile" policy
  - Use (auth.jwt()->>'user_type') instead of querying user_profiles table
  
  ## Security
  - Users can view their own profile
  - Admins can view all profiles
  - No infinite recursion
*/

-- Drop the problematic policy
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;

-- Recreate with JWT-based admin check (no recursion)
CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    auth.uid() = id 
    OR 
    (auth.jwt()->>'user_type') = 'admin'
  );