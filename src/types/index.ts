// ============================================================
// BeautyConnect -- Core Types
// ============================================================

export type UserRole = 'candidate' | 'employer' | 'admin';

export type SubscriptionTier = 'free' | 'starter' | 'professional' | 'enterprise';

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export type AvailabilityStatus = 'available' | 'open_to_offers' | 'not_available';

export type EmploymentType = 'full_time' | 'part_time' | 'freelance' | 'contract' | 'temporary';

export type ExperienceLevel = 'fresher' | 'junior' | 'mid_level' | 'senior' | 'expert';

// ---- Users & Auth ----

export interface User {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
  last_sign_in_at?: string;
}

// ---- Candidate Profile ----

export interface CandidateProfile {
  id: string;
  user_id: string;
  slug: string;
  full_name: string;
  professional_title: string;
  tagline?: string;
  bio?: string;
  avatar_url?: string;
  cover_url?: string;
  phone?: string;
  email: string;
  city: string;
  state: string;
  country: string;
  location_lat?: number;
  location_lng?: number;
  experience_level: ExperienceLevel;
  years_experience: number;
  availability_status: AvailabilityStatus;
  preferred_employment_type: EmploymentType[];
  expected_salary_min?: number;
  expected_salary_max?: number;
  salary_currency: string;
  skills: string[];
  specializations: string[];
  languages: string[];
  certifications: Certification[];
  education: Education[];
  work_experience: WorkExperience[];
  portfolio_items: PortfolioItem[];
  social_links: SocialLinks;
  verification_status: VerificationStatus;
  profile_score: number;
  is_featured: boolean;
  is_active: boolean;
  profile_views: number;
  created_at: string;
  updated_at: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issue_date: string;
  expiry_date?: string;
  certificate_url?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start_year: number;
  end_year?: number;
  is_current: boolean;
  description?: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  employment_type: EmploymentType;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  city?: string;
  description?: string;
  skills_used?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  category: string;
  tags?: string[];
  created_at: string;
}

export interface SocialLinks {
  instagram?: string;
  linkedin?: string;
  facebook?: string;
  youtube?: string;
  website?: string;
}

// ---- Employer / Salon ----

export interface EmployerProfile {
  id: string;
  user_id: string;
  slug: string;
  business_name: string;
  business_type: string;
  tagline?: string;
  description?: string;
  logo_url?: string;
  cover_url?: string;
  phone: string;
  email: string;
  website?: string;
  city: string;
  state: string;
  country: string;
  address?: string;
  pincode?: string;
  team_size?: string;
  established_year?: number;
  social_links: SocialLinks;
  verification_status: VerificationStatus;
  subscription_tier: SubscriptionTier;
  subscription_status: 'active' | 'inactive' | 'trial' | 'expired';
  subscription_expires_at?: string;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// ---- Job Postings ----

export interface JobPosting {
  id: string;
  employer_id: string;
  employer?: EmployerProfile;
  title: string;
  slug: string;
  description: string;
  requirements?: string;
  benefits?: string;
  employment_type: EmploymentType;
  experience_level: ExperienceLevel;
  skills_required: string[];
  specializations: string[];
  city: string;
  state: string;
  is_remote: boolean;
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  openings: number;
  application_deadline?: string;
  is_active: boolean;
  is_featured: boolean;
  applications_count: number;
  views_count: number;
  created_at: string;
  updated_at: string;
}

// ---- Saved Candidates ----

export interface SavedCandidate {
  id: string;
  employer_id: string;
  candidate_id: string;
  candidate?: CandidateProfile;
  notes?: string;
  stage: 'shortlisted' | 'contacted' | 'interview' | 'offered' | 'hired' | 'rejected';
  created_at: string;
}

// ---- Subscriptions & Payments ----

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  price_monthly: number;
  price_yearly: number;
  currency: string;
  features: string[];
  limits: {
    candidate_views_per_month: number;
    saved_candidates: number;
    job_postings: number;
    contact_access: number;
    ai_recommendations: number;
  };
  is_popular?: boolean;
}

export interface Payment {
  id: string;
  employer_id: string;
  razorpay_order_id: string;
  razorpay_payment_id?: string;
  amount: number;
  currency: string;
  plan: SubscriptionTier;
  billing_cycle: 'monthly' | 'yearly';
  status: 'created' | 'authorized' | 'captured' | 'refunded' | 'failed';
  created_at: string;
}

// ---- Analytics ----

export interface AdminAnalytics {
  total_candidates: number;
  total_employers: number;
  total_jobs: number;
  total_revenue: number;
  active_subscriptions: number;
  new_signups_today: number;
  new_signups_this_week: number;
  new_signups_this_month: number;
  verification_pending: number;
  monthly_revenue: { month: string; revenue: number }[];
  user_growth: { month: string; candidates: number; employers: number }[];
  top_cities: { city: string; count: number }[];
  top_skills: { skill: string; count: number }[];
}

// ---- Search & Filters ----

export interface CandidateSearchFilters {
  query?: string;
  skills?: string[];
  specializations?: string[];
  city?: string;
  state?: string;
  experience_level?: ExperienceLevel[];
  availability_status?: AvailabilityStatus[];
  employment_type?: EmploymentType[];
  salary_min?: number;
  salary_max?: number;
  is_verified?: boolean;
  sort_by?: 'profile_score' | 'created_at' | 'profile_views' | 'experience';
  sort_order?: 'asc' | 'desc';
  page?: number;
  per_page?: number;
}

// ---- AI Features ----

export interface AIProfileSuggestion {
  score: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  suggestions: {
    category: string;
    priority: 'high' | 'medium' | 'low';
    message: string;
    action?: string;
  }[];
  strengths: string[];
  missing_sections: string[];
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

// ---- Blog ----

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image?: string;
  author: {
    name: string;
    avatar?: string;
    title?: string;
  };
  category: string;
  tags: string[];
  read_time: number;
  is_published: boolean;
  published_at?: string;
  created_at: string;
}

// ---- Notifications ----

export interface Notification {
  id: string;
  user_id: string;
  type: 'profile_view' | 'saved' | 'contact' | 'subscription' | 'verification' | 'job_match';
  title: string;
  message: string;
  is_read: boolean;
  link?: string;
  created_at: string;
}

// ---- API Responses ----

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}
