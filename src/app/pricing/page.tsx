import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Zap, ArrowRight, Star, HelpCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { SUBSCRIPTION_PLANS, formatCurrency } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Pricing -- BeautyConnect',
  description: 'Simple, transparent pricing for salons & beauty businesses. Start hiring beauty professionals today.',
};

const FAQS = [
  {
    q: 'Can beauty professionals use BeautyConnect for free?',
    a: 'Yes! Creating a profile as a beauty professional is completely free -- forever. You can build your portfolio, set your availability, and get discovered by top salons at zero cost.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit/debit cards, UPI, net banking, and wallets through Razorpay. All transactions are 100% secure.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes. You can cancel your subscription at any time from your dashboard. You\'ll continue to have access until the end of your billing period.',
  },
  {
    q: 'Is there a free trial for employers?',
    a: 'Yes! New employers get a 7-day free trial of the Professional plan, no credit card required.',
  },
  {
    q: 'What is the difference between monthly and yearly billing?',
    a: 'Yearly billing gives you 2 months free (equivalent to ~17% savings). The price is charged upfront for the year.',
  },
  {
    q: 'Do you offer custom plans for large salon chains?',
    a: 'Absolutely! For groups with 10+ locations or unique requirements, we offer custom enterprise plans. Contact our team for a tailored quote.',
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="section pb-12 bg-ivory dark:bg-obsidian-900">
          <div className="container-wide text-center">
            <span className="badge-rose px-4 py-2 text-sm font-semibold mb-4 inline-block">
              Simple, Transparent Pricing
            </span>
            <h1 className="font-display text-display-lg font-bold text-obsidian-900 dark:text-ivory mb-4">
              Hire the best beauty talent
              <br />
              <span className="text-gradient italic">without the hassle</span>
            </h1>
            <p className="text-lg text-obsidian-600 dark:text-champagne-400 max-w-xl mx-auto mb-8">
              Flexible plans for every size. From solo salons to luxury chains. Beauty professionals always join for free.
            </p>

            {/* Billing toggle (static) */}
            <div className="inline-flex items-center gap-3 bg-champagne-100 dark:bg-obsidian-800 rounded-full p-1 mb-2">
              <button className="px-5 py-2 rounded-full bg-white dark:bg-obsidian-700 text-obsidian-800 dark:text-ivory font-medium text-sm shadow-sm">
                Monthly
              </button>
              <button className="px-5 py-2 rounded-full text-obsidian-600 dark:text-champagne-400 font-medium text-sm">
                Yearly
                <span className="ml-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 px-1.5 py-0.5 rounded-full">
                  SAVE 17%
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section className="pb-20 bg-ivory dark:bg-obsidian-900">
          <div className="container-wide">
            {/* Free candidate plan banner */}
            <div className="card bg-gradient-to-r from-champagne-100 to-rose-50 dark:from-obsidian-800 dark:to-obsidian-700 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 border-rose-200 dark:border-rose-900/30">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Star size={16} className="text-rose-500 fill-rose-500" />
                  <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory">For Beauty Professionals -- Always Free</h3>
                </div>
                <p className="text-sm text-obsidian-600 dark:text-champagne-400">Create your profile, upload your portfolio, get verified, and get discovered. No credit card, no catch.</p>
              </div>
              <Link href="/auth/candidate" className="btn-primary flex-shrink-0">
                Create Free Profile <ArrowRight size={16} />
              </Link>
            </div>

            {/* Employer plans */}
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold text-obsidian-800 dark:text-champagne-200 mb-1">
                For Salons & Employers
              </h2>
              <p className="text-sm text-obsidian-500 dark:text-obsidian-400">All plans include a 7-day free trial. No credit card required to start.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {SUBSCRIPTION_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`card relative flex flex-col ${
                    plan.is_popular
                      ? 'border-rose-400 dark:border-rose-500 shadow-glow'
                      : ''
                  }`}
                >
                  {plan.is_popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="badge bg-gradient-rose text-white shadow-glow-sm text-xs px-4 py-1.5">
                        <Zap size={12} fill="white" /> Most Popular
                      </span>
                    </div>
                  )}

                  <div className="p-6 flex-1">
                    <h3 className="font-display text-xl font-semibold text-obsidian-900 dark:text-ivory mb-1">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-obsidian-500 dark:text-obsidian-400 mb-6">{plan.description}</p>

                    <div className="mb-6">
                      <div className="flex items-end gap-1">
                        <span className="font-display text-4xl font-bold text-obsidian-900 dark:text-ivory">
                          {formatCurrency(plan.price_monthly)}
                        </span>
                        <span className="text-sm text-obsidian-500 mb-2">/month</span>
                      </div>
                      <p className="text-xs text-obsidian-400 mt-1">
                        {formatCurrency(plan.price_yearly)}/year (billed annually)
                      </p>
                    </div>

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-obsidian-700 dark:text-champagne-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      href="/auth/employer"
                      className={`w-full justify-center ${plan.is_popular ? 'btn-primary' : 'btn-secondary'} btn`}
                    >
                      Start Free Trial
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Enterprise note */}
            <div className="mt-8 text-center p-8 rounded-3xl bg-obsidian-900 dark:bg-obsidian-800 text-ivory">
              <h3 className="font-display text-xl font-semibold mb-2">Need something custom?</h3>
              <p className="text-champagne-400 text-sm mb-4">We build bespoke packages for multi-location chains, staffing agencies, and beauty groups.</p>
              <Link href="/contact" className="btn-outline border-rose-400 text-rose-400 hover:bg-rose-500 hover:text-white hover:border-rose-500">
                Talk to our team
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="section bg-champagne-50 dark:bg-obsidian-800">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <h2 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory">
                Frequently asked questions
              </h2>
            </div>
            <div className="space-y-4">
              {FAQS.map((faq) => (
                <div key={faq.q} className="card p-6">
                  <div className="flex items-start gap-3">
                    <HelpCircle size={18} className="text-rose-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-obsidian-800 dark:text-ivory mb-2">{faq.q}</h4>
                      <p className="text-sm text-obsidian-600 dark:text-champagne-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
