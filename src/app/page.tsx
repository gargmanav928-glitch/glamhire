import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search, Star, CheckCircle, ArrowRight, Sparkles, TrendingUp,
  Users, Briefcase, MapPin, Clock, Award, Shield, Zap,
  Play, ChevronRight
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AIChatWidget from '@/components/ui/AIChatWidget';
import { DEMO_CANDIDATES, DEMO_EMPLOYERS, STATS, TESTIMONIALS } from '@/lib/seed-data';
import { BEAUTY_SPECIALIZATIONS } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'BeautyConnect -- India\'s #1 Beauty Talent Platform',
  description: 'Connect with 12,000+ verified beauty professionals. Find makeup artists, hair stylists, nail technicians, skincare specialists and more.',
};

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI-Powered Matching',
    description: 'Our intelligent algorithm matches salons with the most compatible candidates based on skills, location, and culture fit.',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
  },
  {
    icon: Shield,
    title: 'Verified Profiles',
    description: 'Every professional is manually verified for credentials, certifications, and portfolio authenticity.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
  },
  {
    icon: Zap,
    title: 'Hire in Days',
    description: 'Our streamlined process gets you from shortlisting to offer in an average of 4.2 days.',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'AI-generated profile insights help beauty professionals present themselves to land 3x more interviews.',
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
];

export default function HomePage() {
  const topCandidates = DEMO_CANDIDATES.slice(0, 3);
  const topEmployers = DEMO_EMPLOYERS.slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="overflow-hidden">

        {/* ------ HERO ------ */}
        <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-ivory dark:bg-obsidian-900">
          {/* Background decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-rose-200/40 to-champagne-300/20 dark:from-rose-900/20 dark:to-transparent blur-3xl" />
            <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-champagne-300/30 to-rose-200/20 dark:from-obsidian-800/50 dark:to-transparent blur-3xl" />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
              style={{
                backgroundImage: 'radial-gradient(circle, #C9956C 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </div>

          <div className="container-wide relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

              {/* Left: Text content */}
              <div className="animate-fade-up">
                {/* Eyebrow */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800/50 text-rose-600 dark:text-rose-400 text-sm font-medium mb-6">
                  <Sparkles size={14} />
                  India&apos;s #1 Beauty Talent Platform
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                </div>

                <h1 className="font-display text-display-xl font-bold text-obsidian-900 dark:text-ivory text-balance mb-6 leading-[1.05]">
                  Where Beauty
                  <br />
                  <span className="text-gradient italic">Talent Meets</span>
                  <br />
                  Opportunity
                </h1>

                <p className="text-lg text-obsidian-600 dark:text-champagne-300 leading-relaxed mb-8 max-w-lg">
                  Connect with 12,000+ verified beauty professionals -- makeup artists, hair stylists, nail technicians, skincare experts -- or land your dream role at India&apos;s top salons.
                </p>

                {/* CTA buttons */}
                <div className="flex flex-wrap gap-4 mb-10">
                  <Link href="/auth/candidate" className="btn-primary btn-lg group">
                    Create Free Profile
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/talent" className="btn-secondary btn-lg group">
                    <Search size={18} />
                    Browse Talent
                  </Link>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Professionals', value: '12K+' },
                    { label: 'Salons & Spas', value: '3,200+' },
                    { label: 'Successful Hires', value: '8,900+' },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="font-display text-2xl font-bold text-rose-500">{s.value}</div>
                      <div className="text-xs text-obsidian-500 dark:text-obsidian-400">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Hero image collage */}
              <div className="relative animate-fade-up delay-200 hidden lg:block">
                <div className="relative w-full aspect-square max-w-[520px] mx-auto">
                  {/* Main hero image */}
                  <div className="absolute inset-8 rounded-3xl overflow-hidden shadow-luxury">
                    <Image
                      src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=90"
                      alt="Beauty professional at work"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900/40 to-transparent" />
                  </div>

                  {/* Floating cards */}
                  <div className="absolute -left-6 top-16 animate-float delay-100">
                    <div className="glass rounded-2xl p-3.5 shadow-glass-md flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden">
                        <Image
                          src={DEMO_CANDIDATES[0].avatar_url!}
                          alt="Candidate"
                          width={40}
                          height={40}
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-obsidian-800 dark:text-ivory">Priya Sharma</p>
                        <p className="text-[10px] text-rose-500">Bridal Artist • Available</p>
                      </div>
                      <CheckCircle size={14} className="text-emerald-500" />
                    </div>
                  </div>

                  <div className="absolute -right-6 top-1/3 animate-float delay-300">
                    <div className="glass rounded-2xl p-3.5 shadow-glass-md">
                      <div className="flex items-center gap-2 mb-1">
                        <Star size={12} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs font-bold text-obsidian-800 dark:text-ivory">4.9/5</span>
                      </div>
                      <p className="text-[10px] text-obsidian-500">Platform rating</p>
                      <p className="text-[10px] text-obsidian-500">from 2,400+ reviews</p>
                    </div>
                  </div>

                  <div className="absolute -bottom-2 -left-4 animate-float delay-200">
                    <div className="glass rounded-2xl p-3.5 shadow-glass-md">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp size={14} className="text-emerald-500" />
                        <span className="text-xs font-bold text-emerald-600">+340%</span>
                      </div>
                      <p className="text-[10px] text-obsidian-500">More profile views</p>
                      <p className="text-[10px] text-obsidian-500">with verified badge</p>
                    </div>
                  </div>

                  <div className="absolute -right-4 bottom-12 animate-float">
                    <div className="glass rounded-2xl px-4 py-3 shadow-glass-md">
                      <div className="flex items-center gap-1.5">
                        <div className="flex -space-x-2">
                          {DEMO_CANDIDATES.slice(0, 3).map((c, i) => (
                            <div key={i} className="w-7 h-7 rounded-full overflow-hidden border-2 border-white dark:border-obsidian-800">
                              <Image src={c.avatar_url!} alt="" width={28} height={28} className="object-cover" />
                            </div>
                          ))}
                        </div>
                        <div className="ml-1">
                          <p className="text-xs font-semibold text-obsidian-800 dark:text-ivory">Hiring now</p>
                          <p className="text-[10px] text-obsidian-500">240+ openings</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------ MARQUEE LOGOS ------ */}
        <section className="py-10 bg-champagne-100 dark:bg-obsidian-800 border-y border-[var(--border-default)] overflow-hidden">
          <div className="marquee-container">
            <div className="marquee-track">
              {[...BEAUTY_SPECIALIZATIONS, ...BEAUTY_SPECIALIZATIONS].map((spec, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-obsidian-700 border border-[var(--border-default)] shadow-sm whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                  <span className="text-sm text-obsidian-600 dark:text-champagne-300 font-medium">
                    {spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------ FEATURES ------ */}
        <section className="section bg-ivory dark:bg-obsidian-900">
          <div className="container-wide">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-rose-500 text-sm font-semibold tracking-widest uppercase mb-3">
                Why BeautyConnect
              </p>
              <h2 className="font-display text-display-md font-bold text-obsidian-900 dark:text-ivory mb-4">
                The smarter way to hire & get hired
              </h2>
              <p className="text-obsidian-600 dark:text-champagne-400 leading-relaxed">
                We&apos;ve reimagined beauty industry hiring from the ground up -- combining AI intelligence with human expertise.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature, i) => (
                <div
                  key={feature.title}
                  className="card p-6 group cursor-default"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon size={22} className={feature.color} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-obsidian-600 dark:text-champagne-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------ FEATURED TALENT ------ */}
        <section className="section bg-champagne-50 dark:bg-obsidian-800">
          <div className="container-wide">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-rose-500 text-sm font-semibold tracking-widest uppercase mb-2">
                  Featured Professionals
                </p>
                <h2 className="font-display text-display-md font-bold text-obsidian-900 dark:text-ivory">
                  Exceptional talent, verified
                </h2>
              </div>
              <Link href="/talent" className="btn-ghost hidden sm:flex items-center gap-2">
                View all talent <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {topCandidates.map((candidate) => (
                <div key={candidate.id} className="card card-hover overflow-hidden group">
                  {/* Cover */}
                  <div className="relative h-24 bg-gradient-to-br from-champagne-200 to-champagne-400 dark:from-obsidian-700 dark:to-obsidian-800">
                    <div className="absolute inset-0">
                      <Image
                        src={`https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=60`}
                        alt="cover"
                        fill
                        className="object-cover opacity-40"
                      />
                    </div>
                    {candidate.is_featured && (
                      <span className="absolute top-3 left-3 badge bg-gradient-rose text-white text-[10px]">
                        <Star size={10} fill="white" /> Featured
                      </span>
                    )}
                  </div>

                  <div className="px-5 pb-5">
                    <div className="flex items-end justify-between -mt-8 mb-3">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white dark:ring-obsidian-900 shadow-md">
                        <Image
                          src={candidate.avatar_url!}
                          alt={candidate.full_name}
                          width={64}
                          height={64}
                          className="object-cover"
                        />
                      </div>
                      <div className="text-right mb-1">
                        <span className="text-xs font-bold text-obsidian-700 dark:text-champagne-300 bg-champagne-100 dark:bg-obsidian-700 px-2 py-1 rounded-lg">
                          Score: {candidate.profile_score}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 mb-0.5">
                      <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                        {candidate.full_name}
                      </h3>
                      {candidate.verification_status === 'verified' && (
                        <CheckCircle size={14} className="text-emerald-500" />
                      )}
                    </div>
                    <p className="text-sm text-obsidian-600 dark:text-champagne-400 mb-3">{candidate.professional_title}</p>

                    <div className="flex items-center gap-4 mb-4 text-xs text-obsidian-500 dark:text-obsidian-400">
                      <span className="flex items-center gap-1"><MapPin size={11} />{candidate.city}</span>
                      <span className="flex items-center gap-1"><Briefcase size={11} />{candidate.years_experience}y exp</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {candidate.specializations.slice(0, 2).map((spec) => (
                        <span key={spec} className="badge-rose text-[11px]">{spec}</span>
                      ))}
                    </div>

                    <Link
                      href={`/talent/${candidate.slug}`}
                      className="btn-primary btn-sm w-full justify-center"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link href="/talent" className="btn-secondary">
                Browse all professionals <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* ------ HOW IT WORKS ------ */}
        <section className="section bg-ivory dark:bg-obsidian-900">
          <div className="container-wide">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-rose-500 text-sm font-semibold tracking-widest uppercase mb-3">How it works</p>
              <h2 className="font-display text-display-md font-bold text-obsidian-900 dark:text-ivory mb-4">
                From signup to dream job in 3 steps
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* For Candidates */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="badge-rose px-4 py-2 text-sm font-semibold">For Professionals</span>
                </div>
                <div className="space-y-6">
                  {[
                    { step: '01', title: 'Create your free profile', desc: 'Showcase your skills, upload portfolio, add certifications -- all in under 10 minutes.', icon: Users },
                    { step: '02', title: 'Get AI profile boost', desc: 'Our AI analyzes your profile and gives you personalized tips to maximize visibility.', icon: Sparkles },
                    { step: '03', title: 'Get discovered & hired', desc: "Top salons browse and contact you directly. Accept or decline on your terms.", icon: Award },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-rose flex items-center justify-center text-white text-xs font-bold shadow-glow-sm">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-obsidian-800 dark:text-ivory mb-1">{item.title}</h4>
                        <p className="text-sm text-obsidian-600 dark:text-champagne-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <Link href="/auth/candidate" className="btn-primary inline-flex">
                    Start for free <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* For Employers */}
              <div className="bg-obsidian-900 dark:bg-obsidian-800 rounded-3xl p-8 text-white">
                <div className="flex items-center gap-3 mb-8">
                  <span className="badge bg-rose-500/20 text-rose-400 px-4 py-2 text-sm font-semibold">For Salons & Businesses</span>
                </div>
                <div className="space-y-6">
                  {[
                    { step: '01', title: 'Register your business', desc: 'Create your salon profile and choose a subscription plan that fits your hiring volume.', icon: Briefcase },
                    { step: '02', title: 'Search & filter talent', desc: 'Use AI-powered search to find professionals by skill, location, experience, and availability.', icon: Search },
                    { step: '03', title: 'Connect & hire faster', desc: 'Access contact details, save candidates, and manage your entire hiring pipeline in one place.', icon: CheckCircle },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 text-xs font-bold">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-ivory mb-1">{item.title}</h4>
                        <p className="text-sm text-champagne-400">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                  <Link href="/pricing" className="btn bg-gradient-rose text-white shadow-glow hover:shadow-glow px-6 py-3 rounded-full font-semibold inline-flex items-center gap-2">
                    View Plans <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------ STATS BAND ------ */}
        <section className="py-16 bg-gradient-luxury relative overflow-hidden">
          <div className="absolute inset-0 bg-noise-overlay opacity-20" />
          <div className="container-wide relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: `${STATS.totalCandidates.toLocaleString()}+`, label: 'Beauty Professionals', icon: Users },
                { value: `${STATS.totalSalons.toLocaleString()}+`, label: 'Salons & Spas', icon: Briefcase },
                { value: `${STATS.successfulHires.toLocaleString()}+`, label: 'Successful Hires', icon: CheckCircle },
                { value: `${STATS.satisfactionRate}%`, label: 'Satisfaction Rate', icon: Star },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-display-md font-bold text-gradient-dark mb-2">
                    {stat.value}
                  </div>
                  <p className="text-champagne-400 text-sm flex items-center justify-center gap-1.5">
                    <stat.icon size={14} className="text-rose-400" />
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------ TESTIMONIALS ------ */}
        <section className="section bg-champagne-50 dark:bg-obsidian-800">
          <div className="container-wide">
            <div className="text-center mb-14">
              <p className="text-rose-500 text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
              <h2 className="font-display text-display-md font-bold text-obsidian-900 dark:text-ivory">
                Loved by beauty professionals & salons
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="card p-6">
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-obsidian-600 dark:text-champagne-400 leading-relaxed mb-4 italic">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-default)]">
                    <div className="w-10 h-10 rounded-full overflow-hidden">
                      <Image
                        src={t.avatar}
                        alt={t.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-obsidian-800 dark:text-ivory">{t.name}</p>
                      <p className="text-xs text-obsidian-500">{t.role} • {t.city}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------ FINAL CTA ------ */}
        <section className="section bg-ivory dark:bg-obsidian-900">
          <div className="container-narrow text-center">
            <div className="relative inline-flex flex-col items-center">
              <div className="absolute -inset-8 bg-gradient-to-r from-rose-200/30 via-champagne-300/20 to-rose-200/30 dark:from-rose-900/20 dark:via-transparent dark:to-rose-900/20 rounded-3xl blur-2xl" />
              <div className="relative">
                <span className="badge-rose text-sm font-semibold px-4 py-2 mb-6 inline-block">
                  🌸 Free for all professionals
                </span>
                <h2 className="font-display text-display-lg font-bold text-obsidian-900 dark:text-ivory mb-4 text-balance">
                  Your beauty career starts
                  <br />
                  <span className="text-gradient italic">right here.</span>
                </h2>
                <p className="text-lg text-obsidian-600 dark:text-champagne-400 mb-8 max-w-md mx-auto">
                  Join 12,000+ beauty professionals who found their dream jobs through BeautyConnect.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Link href="/auth/candidate" className="btn-primary btn-lg group">
                    Create Free Profile
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/pricing" className="btn-secondary btn-lg">
                    Hire Talent →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIChatWidget />
    </>
  );
}
