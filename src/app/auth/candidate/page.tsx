import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sparkles, CheckCircle, Eye, EyeOff } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Join as Beauty Professional -- BeautyConnect',
  description: 'Create your free beauty professional profile and get discovered by top salons across India.',
};

const BENEFITS = [
  'Free forever -- no hidden fees',
  'Verified badge to build trust',
  'AI profile optimization tips',
  'Get discovered by 3,200+ salons',
  'Portfolio showcase',
  'Salary benchmarking tools',
];

export default function CandidateAuthPage() {
  return (
    <div className="min-h-screen bg-ivory dark:bg-obsidian-900 flex">
      {/* Left: visual panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-gradient-luxury">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=80"
          alt="Beauty professional"
          fill
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-luxury opacity-80" />

        {/* Content */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5 group mb-16">
            <div className="w-8 h-8 rounded-xl bg-gradient-rose flex items-center justify-center shadow-glow-sm">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-ivory">
              Beauty<span className="text-rose-400">Connect</span>
            </span>
          </Link>

          <h2 className="font-display text-display-md font-bold text-ivory mb-4 leading-tight">
            Your beauty career,
            <br />
            <span className="text-gradient-dark italic">reimagined.</span>
          </h2>
          <p className="text-champagne-400 leading-relaxed mb-10 max-w-sm">
            Join 12,000+ beauty professionals who found their dream roles through India&apos;s most trusted platform.
          </p>

          <div className="space-y-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-rose-400 flex-shrink-0" />
                <span className="text-sm text-champagne-300">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial snippet */}
        <div className="relative z-10">
          <div className="glass rounded-2xl p-4">
            <p className="text-sm text-champagne-300 italic mb-3">
              "I created my profile on a Thursday and had 3 interview calls by Monday. BeautyConnect is the real deal!"
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80"
                  alt="Priya"
                  width={32}
                  height={32}
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-ivory">Priya Sharma</p>
                <p className="text-[10px] text-champagne-400">Senior Bridal Artist, Mumbai</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <div className="p-6 flex items-center justify-between">
          <Link href="/" className="btn-ghost btn-sm flex items-center gap-1.5 text-obsidian-600 dark:text-champagne-400">
            <ArrowLeft size={16} /> Back
          </Link>
          <p className="text-sm text-obsidian-500 dark:text-obsidian-400">
            Are you an employer?{' '}
            <Link href="/auth/employer" className="text-rose-500 hover:underline font-medium">
              Register here
            </Link>
          </p>
        </div>

        {/* Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">
            {/* Logo for mobile */}
            <div className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-7 h-7 rounded-xl bg-gradient-rose flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory">
                Beauty<span className="text-rose-500">Connect</span>
              </span>
            </div>

            <h1 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory mb-2">
              Create your free profile
            </h1>
            <p className="text-sm text-obsidian-500 dark:text-obsidian-400 mb-8">
              Already have an account?{' '}
              <Link href="/auth/candidate/login" className="text-rose-500 hover:underline">Sign in</Link>
            </p>

            {/* Social signup */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="btn-secondary btn-sm justify-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button className="btn-secondary btn-sm justify-center gap-2">
                <svg className="w-4 h-4 text-blue-700" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-[var(--border-default)]" />
              <span className="text-xs text-obsidian-400">or continue with email</span>
              <div className="flex-1 h-px bg-[var(--border-default)]" />
            </div>

            {/* Form fields */}
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">First Name</label>
                  <input type="text" className="input" placeholder="Priya" />
                </div>
                <div>
                  <label className="input-label">Last Name</label>
                  <input type="text" className="input" placeholder="Sharma" />
                </div>
              </div>

              <div>
                <label className="input-label">Email Address</label>
                <input type="email" className="input" placeholder="you@example.com" />
              </div>

              <div>
                <label className="input-label">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-obsidian-500">+91</span>
                  <input type="tel" className="input pl-12" placeholder="98765 43210" />
                </div>
              </div>

              <div>
                <label className="input-label">Professional Title</label>
                <input type="text" className="input" placeholder="e.g. Bridal Makeup Artist" />
              </div>

              <div>
                <label className="input-label">Password</label>
                <div className="relative">
                  <input type="password" className="input pr-11" placeholder="Min. 8 characters" />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-obsidian-400 hover:text-obsidian-600">
                    <Eye size={16} />
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 rounded accent-rose-500" />
                <span className="text-xs text-obsidian-600 dark:text-champagne-400">
                  I agree to BeautyConnect's{' '}
                  <Link href="/terms" className="text-rose-500 hover:underline">Terms of Service</Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-rose-500 hover:underline">Privacy Policy</Link>
                </span>
              </label>

              <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
                Create Free Profile 🌸
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
