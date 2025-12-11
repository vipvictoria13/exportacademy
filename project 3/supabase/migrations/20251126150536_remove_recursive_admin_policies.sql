/*
  # Remove Recursive Admin Policies

  ## Problem
  Policies that check for admin status by querying user_profiles cause infinite recursion.
  Using auth.jwt()->>'user_type' doesn't work because user_type isn't stored in JWT metadata.

  ## Solution
  Remove the old problematic policies and keep it simple:
  - Users can only view their own profile
  - Service role has full access (for admin operations)
  
  Admin operations should be done through the service role key in the backend/edge functions,
  not through RLS policies.

  ## Changes
  - Drop all policies except basic user access
  - Recreate simple, non-recursive policies
  - Service role still has full access
  
  ## Security
  - Users can view/update their own profile
  - Admins must use service role for full access
  - No infinite recursion
*/

-- Drop all existing policies
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Allow profile creation" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can delete profiles" ON user_profiles;

-- Simple policy: Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Simple policy: Users can insert their own profile (for registration)
CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Simple policy: Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);