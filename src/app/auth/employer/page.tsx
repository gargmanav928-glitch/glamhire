import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Sparkles, CheckCircle, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Register Your Salon -- BeautyConnect',
  description: 'Subscribe and start hiring the best beauty talent in India. Find verified professionals fast.',
};

const EMPLOYER_BENEFITS = [
  'Access 12,000+ verified professionals',
  'AI-powered candidate matching',
  'Advanced search & filters',
  'Hire in as little as 4 days',
  '7-day free trial included',
  'Dedicated account support',
];

export default function EmployerAuthPage() {
  return (
    <div className="min-h-screen bg-ivory dark:bg-obsidian-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-obsidian-900">
        <Image
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900&q=80"
          alt="Luxury salon"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian-900/50 to-obsidian-900/90" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5 mb-16">
            <div className="w-8 h-8 rounded-xl bg-gradient-rose flex items-center justify-center shadow-glow-sm">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-ivory">
              Beauty<span className="text-rose-400">Connect</span>
            </span>
          </Link>

          <h2 className="font-display text-display-md font-bold text-ivory mb-4">
            Hire smarter.
            <br />
            <span className="text-gradient italic">Grow faster.</span>
          </h2>
          <p className="text-champagne-400 leading-relaxed mb-10 max-w-sm">
            India&apos;s top salons trust BeautyConnect to find, evaluate, and hire exceptional beauty professionals.
          </p>

          <div className="space-y-3">
            {EMPLOYER_BENEFITS.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle size={16} className="text-rose-400 flex-shrink-0" />
                <span className="text-sm text-champagne-300">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 glass rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <Building2 size={16} className="text-rose-400" />
            <span className="text-xs font-semibold text-ivory">Labels Luxury Salon, Mumbai</span>
          </div>
          <p className="text-xs text-champagne-400 italic">
            "We hired 4 incredible professionals within 2 weeks. BeautyConnect has completely transformed how we build our team."
          </p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 flex items-center justify-between">
          <Link href="/" className="btn-ghost btn-sm flex items-center gap-1.5">
            <ArrowLeft size={16} /> Back
          </Link>
          <p className="text-sm text-obsidian-500 dark:text-obsidian-400">
            Are you a professional?{' '}
            <Link href="/auth/candidate" className="text-rose-500 hover:underline font-medium">
              Join free
            </Link>
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">
            <div className="flex items-center gap-2 mb-8 lg:hidden">
              <div className="w-7 h-7 rounded-xl bg-gradient-rose flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <span className="font-display text-lg font-semibold">Beauty<span className="text-rose-500">Connect</span></span>
            </div>

            <h1 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory mb-2">
              Register your salon
            </h1>
            <p className="text-sm text-obsidian-500 dark:text-obsidian-400 mb-8">
              Start your 7-day free trial. No credit card required.
            </p>

            <form className="space-y-4">
              <div>
                <label className="input-label">Business Name</label>
                <input type="text" className="input" placeholder="Labels Luxury Salon" />
              </div>

              <div>
                <label className="input-label">Business Type</label>
                <select className="input">
                  <option value="">Select type...</option>
                  <option>Luxury Salon</option>
                  <option>Hair Salon</option>
                  <option>Spa & Wellness</option>
                  <option>Nail Studio</option>
                  <option>Bridal Studio</option>
                  <option>Beauty Academy</option>
                  <option>Multi-location Chain</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">Contact Person</label>
                  <input type="text" className="input" placeholder="Rajiv Khanna" />
                </div>
                <div>
                  <label className="input-label">Phone</label>
                  <input type="tel" className="input" placeholder="98765 43210" />
                </div>
              </div>

              <div>
                <label className="input-label">Work Email</label>
                <input type="email" className="input" placeholder="hr@yoursalon.com" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="input-label">City</label>
                  <input type="text" className="input" placeholder="Mumbai" />
                </div>
                <div>
                  <label className="input-label">State</label>
                  <input type="text" className="input" placeholder="Maharashtra" />
                </div>
              </div>

              <div>
                <label className="input-label">Password</label>
                <input type="password" className="input" placeholder="Min. 8 characters" />
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 rounded accent-rose-500" />
                <span className="text-xs text-obsidian-600 dark:text-champagne-400">
                  I agree to BeautyConnect's{' '}
                  <Link href="/terms" className="text-rose-500 hover:underline">Terms</Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-rose-500 hover:underline">Privacy Policy</Link>
                </span>
              </label>

              <button type="submit" className="btn-primary w-full justify-center py-4 text-base">
                Start 7-Day Free Trial →
              </button>

              <p className="text-center text-xs text-obsidian-400">
                After trial, choose a plan starting at ₹999/month. Cancel anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
