/*
  # Demand Forecasting Platform - Database Schema
  
  ## Overview
  This migration creates the complete database schema for a demand forecasting platform
  that allows users to upload historical sales data and generate predictions.
  
  ## New Tables
  
  ### 1. profiles
  Extended user profile information linked to auth.users
  - `id` (uuid, primary key) - References auth.users
  - `email` (text) - User email
  - `full_name` (text) - User's full name
  - `company_name` (text) - Company/Business name
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### 2. datasets
  Stores information about uploaded CSV datasets
  - `id` (uuid, primary key) - Unique dataset identifier
  - `user_id` (uuid) - References profiles(id)
  - `name` (text) - Dataset name
  - `file_url` (text) - Storage URL of uploaded CSV
  - `row_count` (integer) - Number of rows in dataset
  - `columns` (jsonb) - Column names and types
  - `date_range_start` (date) - Earliest date in dataset
  - `date_range_end` (date) - Latest date in dataset
  - `created_at` (timestamptz) - Upload timestamp
  
  ### 3. forecasts
  Stores forecast requests and results
  - `id` (uuid, primary key) - Unique forecast identifier
  - `user_id` (uuid) - References profiles(id)
  - `dataset_id` (uuid) - References datasets(id)
  - `forecast_days` (integer) - Number of days to forecast (7, 15, 30, 60, 90)
  - `filters` (jsonb) - Applied filters (city, product, category, price, discount)
  - `results` (jsonb) - Forecast results and predictions
  - `status` (text) - Status: 'processing', 'completed', 'failed'
  - `created_at` (timestamptz) - Forecast request timestamp
  - `completed_at` (timestamptz) - Forecast completion timestamp
  
  ### 4. business_insights
  Stores business analytics and insights
  - `id` (uuid, primary key) - Unique insight identifier
  - `user_id` (uuid) - References profiles(id)
  - `dataset_id` (uuid) - References datasets(id)
  - `insights_data` (jsonb) - Comprehensive business metrics and trends
  - `generated_at` (timestamptz) - Generation timestamp
  
  ## Security
  
  ### Row Level Security (RLS)
  All tables have RLS enabled with policies that ensure:
  - Users can only access their own data
  - Authenticated users can create new records
  - Users can update and delete only their own records
  
  ### Policies Created
  For each table (profiles, datasets, forecasts, business_insights):
  - SELECT: Users can view only their own records
  - INSERT: Authenticated users can create records for themselves
  - UPDATE: Users can update only their own records
  - DELETE: Users can delete only their own records
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  company_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create datasets table
CREATE TABLE IF NOT EXISTS datasets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  file_url text NOT NULL,
  row_count integer DEFAULT 0,
  columns jsonb DEFAULT '[]'::jsonb,
  date_range_start date,
  date_range_end date,
  created_at timestamptz DEFAULT now()
);

-- Create forecasts table
CREATE TABLE IF NOT EXISTS forecasts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  dataset_id uuid NOT NULL REFERENCES datasets(id) ON DELETE CASCADE,
  forecast_days integer NOT NULL DEFAULT 30,
  filters jsonb DEFAULT '{}'::jsonb,
  results jsonb DEFAULT '{}'::jsonb,
  status text DEFAULT 'processing',
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

-- Create business_insights table
CREATE TABLE IF NOT EXISTS business_insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  dataset_id uuid REFERENCES datasets(id) ON DELETE CASCADE,
  insights_data jsonb DEFAULT '{}'::jsonb,
  generated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE forecasts ENABLE ROW LEVEL SECURITY;
ALTER TABLE business_insights ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can delete own profile"
  ON profiles FOR DELETE
  TO authenticated
  USING (auth.uid() = id);

-- Datasets Policies
CREATE POLICY "Users can view own datasets"
  ON datasets FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own datasets"
  ON datasets FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own datasets"
  ON datasets FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own datasets"
  ON datasets FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Forecasts Policies
CREATE POLICY "Users can view own forecasts"
  ON forecasts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own forecasts"
  ON forecasts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own forecasts"
  ON forecasts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own forecasts"
  ON forecasts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Business Insights Policies
CREATE POLICY "Users can view own business insights"
  ON business_insights FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own business insights"
  ON business_insights FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own business insights"
  ON business_insights FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own business insights"
  ON business_insights FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_datasets_user_id ON datasets(user_id);
CREATE INDEX IF NOT EXISTS idx_forecasts_user_id ON forecasts(user_id);
CREATE INDEX IF NOT EXISTS idx_forecasts_dataset_id ON forecasts(dataset_id);
CREATE INDEX IF NOT EXISTS idx_business_insights_user_id ON business_insights(user_id);
CREATE INDEX IF NOT EXISTS idx_forecasts_status ON forecasts(status);
CREATE INDEX IF NOT EXISTS idx_forecasts_created_at ON forecasts(created_at DESC);