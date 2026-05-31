-- ============================================================
-- BeautyConnect — Supabase Schema Migration
-- Run in Supabase SQL editor or via CLI
-- ============================================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ---- ENUMS ----

CREATE TYPE user_role AS ENUM ('candidate', 'employer', 'admin');
CREATE TYPE verification_status AS ENUM ('unverified', 'pending', 'verified', 'rejected');
CREATE TYPE availability_status AS ENUM ('available', 'open_to_offers', 'not_available');
CREATE TYPE experience_level AS ENUM ('fresher', 'junior', 'mid_level', 'senior', 'expert');
CREATE TYPE employment_type AS ENUM ('full_time', 'part_time', 'freelance', 'contract', 'temporary');
CREATE TYPE subscription_tier AS ENUM ('free', 'starter', 'professional', 'enterprise');
CREATE TYPE subscription_status AS ENUM ('active', 'inactive', 'trial', 'expired');
CREATE TYPE payment_status AS ENUM ('created', 'authorized', 'captured', 'refunded', 'failed');
CREATE TYPE pipeline_stage AS ENUM ('shortlisted', 'contacted', 'interview', 'offered', 'hired', 'rejected');

-- ---- PROFILES TABLE (extends Supabase auth.users) ----

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'candidate',
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- CANDIDATES ----

CREATE TABLE public.candidates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  professional_title TEXT NOT NULL,
  tagline TEXT,
  bio TEXT,
  avatar_url TEXT,
  cover_url TEXT,
  phone TEXT,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  experience_level experience_level NOT NULL DEFAULT 'fresher',
  years_experience INTEGER NOT NULL DEFAULT 0,
  availability_status availability_status NOT NULL DEFAULT 'available',
  preferred_employment_type employment_type[] DEFAULT '{}',
  expected_salary_min INTEGER,
  expected_salary_max INTEGER,
  salary_currency TEXT NOT NULL DEFAULT 'INR',
  skills TEXT[] DEFAULT '{}',
  specializations TEXT[] DEFAULT '{}',
  languages TEXT[] DEFAULT '{"English", "Hindi"}',
  certifications JSONB DEFAULT '[]',
  education JSONB DEFAULT '[]',
  work_experience JSONB DEFAULT '[]',
  portfolio_items JSONB DEFAULT '[]',
  social_links JSONB DEFAULT '{}',
  verification_status verification_status NOT NULL DEFAULT 'unverified',
  verification_notes TEXT,
  profile_score INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  profile_views INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- EMPLOYERS ----

CREATE TABLE public.employers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT UNIQUE NOT NULL,
  business_name TEXT NOT NULL,
  business_type TEXT NOT NULL,
  tagline TEXT,
  description TEXT,
  logo_url TEXT,
  cover_url TEXT,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT 'India',
  address TEXT,
  pincode TEXT,
  team_size TEXT,
  established_year INTEGER,
  social_links JSONB DEFAULT '{}',
  verification_status verification_status NOT NULL DEFAULT 'unverified',
  subscription_tier subscription_tier NOT NULL DEFAULT 'free',
  subscription_status subscription_status NOT NULL DEFAULT 'inactive',
  subscription_expires_at TIMESTAMPTZ,
  razorpay_customer_id TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- JOB POSTINGS ----

CREATE TABLE public.job_postings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT,
  benefits TEXT,
  employment_type employment_type NOT NULL DEFAULT 'full_time',
  experience_level experience_level NOT NULL DEFAULT 'junior',
  skills_required TEXT[] DEFAULT '{}',
  specializations TEXT[] DEFAULT '{}',
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  is_remote BOOLEAN DEFAULT FALSE,
  salary_min INTEGER,
  salary_max INTEGER,
  salary_currency TEXT DEFAULT 'INR',
  openings INTEGER DEFAULT 1,
  application_deadline TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  applications_count INTEGER DEFAULT 0,
  views_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- SAVED CANDIDATES ----

CREATE TABLE public.saved_candidates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  candidate_id UUID NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  notes TEXT,
  stage pipeline_stage NOT NULL DEFAULT 'shortlisted',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(employer_id, candidate_id)
);

-- ---- PAYMENTS ----

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  employer_id UUID NOT NULL REFERENCES employers(id) ON DELETE CASCADE,
  razorpay_order_id TEXT UNIQUE NOT NULL,
  razorpay_payment_id TEXT,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  plan subscription_tier NOT NULL,
  billing_cycle TEXT NOT NULL DEFAULT 'monthly',
  status payment_status NOT NULL DEFAULT 'created',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- PROFILE VIEWS LOG ----

CREATE TABLE public.profile_views (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  candidate_id UUID NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  viewer_employer_id UUID REFERENCES employers(id) ON DELETE SET NULL,
  viewer_ip TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- NOTIFICATIONS ----

CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ---- INDEXES ----

CREATE INDEX idx_candidates_slug ON candidates(slug);
CREATE INDEX idx_candidates_city ON candidates(city);
CREATE INDEX idx_candidates_availability ON candidates(availability_status);
CREATE INDEX idx_candidates_experience_level ON candidates(experience_level);
CREATE INDEX idx_candidates_profile_score ON candidates(profile_score DESC);
CREATE INDEX idx_candidates_verification ON candidates(verification_status);
CREATE INDEX idx_candidates_skills ON candidates USING GIN(skills);
CREATE INDEX idx_candidates_specializations ON candidates USING GIN(specializations);
CREATE INDEX idx_candidates_search ON candidates USING GIN(
  to_tsvector('english', full_name || ' ' || professional_title || ' ' || COALESCE(bio, ''))
);

CREATE INDEX idx_employers_slug ON employers(slug);
CREATE INDEX idx_employers_city ON employers(city);
CREATE INDEX idx_employers_subscription ON employers(subscription_status);

CREATE INDEX idx_jobs_employer ON job_postings(employer_id);
CREATE INDEX idx_jobs_city ON job_postings(city);
CREATE INDEX idx_jobs_active ON job_postings(is_active);

CREATE INDEX idx_saved_employer ON saved_candidates(employer_id);
CREATE INDEX idx_saved_stage ON saved_candidates(stage);

CREATE INDEX idx_notifications_user ON notifications(user_id, is_read);

-- ---- ROW LEVEL SECURITY ----

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE employers ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/write their own
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- Candidates: public read, own write
CREATE POLICY "Public can view active candidates" ON candidates FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Candidates can manage own profile" ON candidates FOR ALL USING (auth.uid() = user_id);

-- Employers: authenticated employers can view candidates
CREATE POLICY "Employers with subscription can view candidates" ON candidates
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM employers e
      WHERE e.user_id = auth.uid()
      AND e.subscription_status = 'active'
    )
    OR is_active = TRUE
  );

-- Job postings: public read, employer write
CREATE POLICY "Public can view active jobs" ON job_postings FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Employers manage own jobs" ON job_postings FOR ALL
  USING (employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid()));

-- Saved candidates: employer only
CREATE POLICY "Employers manage saved candidates" ON saved_candidates FOR ALL
  USING (employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid()));

-- Payments: employer only
CREATE POLICY "Employers view own payments" ON payments FOR SELECT
  USING (employer_id IN (SELECT id FROM employers WHERE user_id = auth.uid()));

-- Notifications: user only
CREATE POLICY "Users view own notifications" ON notifications FOR ALL USING (auth.uid() = user_id);

-- ---- TRIGGERS ----

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER candidates_updated_at BEFORE UPDATE ON candidates FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER employers_updated_at BEFORE UPDATE ON employers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER jobs_updated_at BEFORE UPDATE ON job_postings FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-increment profile views
CREATE OR REPLACE FUNCTION increment_profile_views()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE candidates SET profile_views = profile_views + 1 WHERE id = NEW.candidate_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_profile_view AFTER INSERT ON profile_views FOR EACH ROW EXECUTE FUNCTION increment_profile_views();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'candidate')::user_role,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
