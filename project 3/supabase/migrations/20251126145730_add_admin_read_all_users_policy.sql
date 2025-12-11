/*
  # Add Admin Policy to Read All Users

  This migration adds a policy that allows admin users to view all user profiles.
  Currently, users can only view their own profile, which prevents admins from
  seeing all users in the user management page.

  ## Changes
  - Add policy for admins to view all user profiles
  
  ## Security
  - Only users with user_type = 'admin' can view all profiles
  - Other users can still only view their own profile
*/

-- Add policy for admins to view all users
CREATE POLICY "Admins can view all profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = (select auth.uid())
      AND user_type = 'admin'
    )
  );