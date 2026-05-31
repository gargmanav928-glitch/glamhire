import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { formatDistanceToNow, format } from 'date-fns';

// Tailwind class merger
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format currency in INR
export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

// Format salary range
export function formatSalaryRange(min?: number, max?: number, currency = 'INR'): string {
  if (!min && !max) return 'Negotiable';
  if (!max) return `${formatCurrency(min!, currency)}+`;
  if (!min) return `Up to ${formatCurrency(max, currency)}`;
  return `${formatCurrency(min, currency)} – ${formatCurrency(max, currency)}`;
}

// Format relative date
export function formatRelativeDate(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

// Format date
export function formatDate(date: string, pattern = 'MMM d, yyyy'): string {
  return format(new Date(date), pattern);
}

// Generate slug
export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Get initials
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// Get avatar URL (fallback to UI Avatars)
export function getAvatarUrl(avatarUrl?: string | null, name?: string): string {
  if (avatarUrl) return avatarUrl;
  const n = encodeURIComponent(name || 'User');
  return `https://ui-avatars.com/api/?name=${n}&background=C9956C&color=FAF7F4&bold=true&format=svg`;
}

// Profile score to grade
export function scoreToGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  if (score >= 45) return 'D';
  return 'F';
}

// Profile score color
export function scoreColor(score: number): string {
  if (score >= 90) return 'text-emerald-500';
  if (score >= 75) return 'text-blue-500';
  if (score >= 60) return 'text-amber-500';
  if (score >= 45) return 'text-orange-500';
  return 'text-rose-500';
}

// Experience level label
export const experienceLevelLabels: Record<string, string> = {
  fresher: 'Fresher (0–1 yr)',
  junior: 'Junior (1–3 yrs)',
  mid_level: 'Mid-Level (3–5 yrs)',
  senior: 'Senior (5–8 yrs)',
  expert: 'Expert (8+ yrs)',
};

// Employment type label
export const employmentTypeLabels: Record<string, string> = {
  full_time: 'Full Time',
  part_time: 'Part Time',
  freelance: 'Freelance',
  contract: 'Contract',
  temporary: 'Temporary',
};

// Availability label & color
export const availabilityConfig = {
  available: {
    label: 'Available Now',
    color: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  open_to_offers: {
    label: 'Open to Offers',
    color: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  not_available: {
    label: 'Not Available',
    color: 'text-slate-500',
    dot: 'bg-slate-400',
  },
} as const;

// Subscription plan config
export const SUBSCRIPTION_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price_monthly: 999,
    price_yearly: 8999,
    currency: 'INR',
    description: 'Perfect for small salons & independent stylists',
    features: [
      '50 candidate views/month',
      'Save up to 20 candidates',
      '2 job postings',
      'Basic search filters',
      'Email support',
    ],
    limits: {
      candidate_views_per_month: 50,
      saved_candidates: 20,
      job_postings: 2,
      contact_access: 10,
      ai_recommendations: 5,
    },
    is_popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price_monthly: 2499,
    price_yearly: 22499,
    currency: 'INR',
    description: 'For growing salons & spa chains',
    features: [
      '300 candidate views/month',
      'Save up to 100 candidates',
      '10 job postings',
      'Advanced AI-powered search',
      'Candidate contact access',
      'AI hiring recommendations',
      'Priority support',
      'Analytics dashboard',
    ],
    limits: {
      candidate_views_per_month: 300,
      saved_candidates: 100,
      job_postings: 10,
      contact_access: 50,
      ai_recommendations: 50,
    },
    is_popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price_monthly: 5999,
    price_yearly: 53999,
    currency: 'INR',
    description: 'For large salon chains & beauty groups',
    features: [
      'Unlimited candidate views',
      'Unlimited saved candidates',
      'Unlimited job postings',
      'Full AI suite',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
      'SLA guarantee',
      'Team seats (5 users)',
    ],
    limits: {
      candidate_views_per_month: -1,
      saved_candidates: -1,
      job_postings: -1,
      contact_access: -1,
      ai_recommendations: -1,
    },
    is_popular: false,
  },
];

// Beauty industry specializations
export const BEAUTY_SPECIALIZATIONS = [
  'Hair Styling',
  'Hair Coloring & Balayage',
  'Hair Cutting',
  'Bridal Makeup',
  'Airbrush Makeup',
  'Nail Art',
  'Gel Nails & Acrylics',
  'Facial & Skincare',
  'Waxing & Threading',
  'Eyebrow Shaping',
  'Lash Extensions',
  'Microblading',
  'Permanent Makeup',
  'Massage Therapy',
  'Body Treatments',
  'Mehndi / Henna',
  'Hair Keratin Treatment',
  'Hair Extensions',
  'Scalp Treatments',
  'Aesthetic Treatments',
  'Dermaplaning',
  'Chemical Peels',
  'Microdermabrasion',
  'Laser Hair Removal',
  'Eyebrow Tinting',
  'Eyelash Tinting',
  'Swedish Massage',
  'Deep Tissue Massage',
  'Aromatherapy',
  'Reflexology',
];

// Indian cities
export const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Surat', 'Kanpur', 'Nagpur', 'Indore', 'Thane',
  'Bhopal', 'Visakhapatnam', 'Vadodara', 'Coimbatore', 'Agra',
  'Kochi', 'Chandigarh', 'Goa', 'Mysore', 'Amritsar',
  'Noida', 'Gurgaon', 'Faridabad', 'Meerut', 'Nashik',
];

// Truncate text
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

// Validate email
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Validate phone (Indian)
export function isValidPhone(phone: string): boolean {
  return /^(\+91|91)?[6-9]\d{9}$/.test(phone.replace(/\s/g, ''));
}

// Random ID
export function randomId(): string {
  return Math.random().toString(36).substring(2, 10);
}

// Debounce — explicit typing avoids strict mode issues
export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delay: number
): (...args: TArgs) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: TArgs) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}
