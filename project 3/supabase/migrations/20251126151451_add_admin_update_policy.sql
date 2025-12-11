/*
  # Add Admin Update Policy

  ## Overview
  This migration adds a policy that allows admins to update any user profile,
  including changing user types (e.g., promoting users to admin).

  ## Changes
  - Add policy for admins to update all profiles using service role

  ## Security
  - This operation uses service role permissions
  - Only accessible through authenticated admin endpoints
*/

-- Grant service role full update access
CREATE POLICY "Service role can update all profiles"
  ON user_profiles
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);