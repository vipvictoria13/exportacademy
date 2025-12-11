/*
  # Fix RLS Performance and Security Issues

  ## Overview
  This migration optimizes Row Level Security policies by wrapping auth.uid() calls
  in SELECT statements to prevent re-evaluation for each row. It also addresses
  other security and performance issues.

  ## Changes Made

  ### 1. RLS Policy Optimization
  - Updated all policies to use (SELECT auth.uid()) instead of auth.uid()
  - This prevents the function from being re-evaluated for each row
  - Significantly improves query performance at scale

  ### 2. Index Cleanup
  - Removed unused indexes that are not being utilized
  - Kept only the indexes that are actively used for queries

  ### 3. Policy Consolidation
  - Combined multiple permissive policies into single policies using OR conditions
  - This simplifies the policy structure and improves performance

  ### 4. Function Security
  - Fixed search_path for update_updated_at_column function
  - Set immutable search_path to prevent security issues

  ## Tables Modified
  - favorites: 3 policies optimized
  - user_profiles: 5 policies optimized and consolidated
*/

-- Drop existing policies on favorites table
DROP POLICY IF EXISTS "Users can view own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can insert own favorites" ON favorites;
DROP POLICY IF EXISTS "Users can delete own favorites" ON favorites;

-- Create optimized policies for favorites
CREATE POLICY "Users can view own favorites"
  ON favorites
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

CREATE POLICY "Users can insert own favorites"
  ON favorites
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites
  FOR DELETE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id);

-- Drop unused index on favorites
DROP INDEX IF EXISTS idx_favorites_academy_id;

-- Drop existing policies on user_profiles table
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can update all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Allow profile creation" ON user_profiles;
DROP POLICY IF EXISTS "Admins can delete profiles" ON user_profiles;

-- Create consolidated and optimized policies for user_profiles
-- Combine SELECT policies into one with OR condition
CREATE POLICY "Users and admins can view profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    (SELECT auth.uid()) = id
    OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.user_type = 'admin'
    )
  );

-- Combine UPDATE policies into one with OR condition
CREATE POLICY "Users and admins can update profiles"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (
    (SELECT auth.uid()) = id
    OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.user_type = 'admin'
    )
  )
  WITH CHECK (
    (
      (SELECT auth.uid()) = id
      AND user_type = (SELECT user_type FROM user_profiles WHERE id = (SELECT auth.uid()))
      AND status = (SELECT status FROM user_profiles WHERE id = (SELECT auth.uid()))
    )
    OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.user_type = 'admin'
    )
  );

-- Optimized INSERT policy
CREATE POLICY "Allow profile creation"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id);

-- Optimized DELETE policy (admin only)
CREATE POLICY "Admins can delete profiles"
  ON user_profiles
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.user_type = 'admin'
    )
  );

-- Drop unused indexes on user_profiles
DROP INDEX IF EXISTS idx_user_profiles_user_type;
DROP INDEX IF EXISTS idx_user_profiles_status;

-- Fix function security - set immutable search_path
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate the trigger
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
