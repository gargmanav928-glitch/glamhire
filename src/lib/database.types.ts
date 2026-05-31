// Auto-generated types from Supabase schema
// Run: npx supabase gen types typescript --project-id YOUR_PROJECT_ID > src/lib/database.types.ts

export type Database = {
  public: {
    Tables: {
      candidates: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          full_name: string;
          professional_title: string;
          tagline: string | null;
          bio: string | null;
          avatar_url: string | null;
          cover_url: string | null;
          phone: string | null;
          email: string;
          city: string;
          state: string;
          country: string;
          experience_level: string;
          years_experience: number;
          availability_status: string;
          preferred_employment_type: string[];
          expected_salary_min: number | null;
          expected_salary_max: number | null;
          salary_currency: string;
          skills: string[];
          specializations: string[];
          languages: string[];
          certifications: Record<string, unknown>[];
          education: Record<string, unknown>[];
          work_experience: Record<string, unknown>[];
          portfolio_items: Record<string, unknown>[];
          social_links: Record<string, unknown>;
          verification_status: string;
          profile_score: number;
          is_featured: boolean;
          is_active: boolean;
          profile_views: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['candidates']['Row']>;
        Update: Partial<Database['public']['Tables']['candidates']['Row']>;
      };
      employers: {
        Row: {
          id: string;
          user_id: string;
          slug: string;
          business_name: string;
          business_type: string;
          tagline: string | null;
          description: string | null;
          logo_url: string | null;
          phone: string;
          email: string;
          city: string;
          state: string;
          country: string;
          verification_status: string;
          subscription_tier: string;
          subscription_status: string;
          subscription_expires_at: string | null;
          is_featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['employers']['Row']>;
        Update: Partial<Database['public']['Tables']['employers']['Row']>;
      };
      job_postings: {
        Row: {
          id: string;
          employer_id: string;
          title: string;
          slug: string;
          description: string;
          employment_type: string;
          experience_level: string;
          skills_required: string[];
          city: string;
          state: string;
          salary_min: number | null;
          salary_max: number | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database['public']['Tables']['job_postings']['Row']>;
        Update: Partial<Database['public']['Tables']['job_postings']['Row']>;
      };
      saved_candidates: {
        Row: {
          id: string;
          employer_id: string;
          candidate_id: string;
          notes: string | null;
          stage: string;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['saved_candidates']['Row']>;
        Update: Partial<Database['public']['Tables']['saved_candidates']['Row']>;
      };
      payments: {
        Row: {
          id: string;
          employer_id: string;
          razorpay_order_id: string;
          razorpay_payment_id: string | null;
          amount: number;
          currency: string;
          plan: string;
          billing_cycle: string;
          status: string;
          created_at: string;
        };
        Insert: Partial<Database['public']['Tables']['payments']['Row']>;
        Update: Partial<Database['public']['Tables']['payments']['Row']>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
