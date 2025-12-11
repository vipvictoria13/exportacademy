/*
  # Fix Admin View All Users Policy

  The previous admin policy caused issues. This migration fixes it by:
  - Removing the problematic "Admins can view all profiles" policy
  - Modifying the "Users can view own profile" policy to allow admins to view all profiles
  
  ## Changes
  - Drop "Admins can view all profiles" policy
  - Recreate "Users can view own profile" to include admin check
  
  ## Security
  - Users can view their own profile
  - Admins can view all profiles
  - Uses optimized auth.uid() pattern
*/

-- Drop the problematic admin policy
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;

-- Drop and recreate the view policy with admin support
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;

CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    (select auth.uid()) = id 
    OR 
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = (select auth.uid())
      AND up.user_type = 'admin'
    )
  );