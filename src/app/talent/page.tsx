import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search, Filter, MapPin, Briefcase, CheckCircle,
  SlidersHorizontal, Clock
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { DEMO_CANDIDATES } from '@/lib/seed-data';
import {
  BEAUTY_SPECIALIZATIONS, INDIAN_CITIES,
  availabilityConfig, experienceLevelLabels
} from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Search Beauty Talent — BeautyConnect',
  description: 'Browse 12,000+ verified beauty professionals. Find makeup artists, hair stylists, nail technicians, and more.',
};

export default function TalentPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Search header */}
        <div className="bg-gradient-luxury py-12 px-4">
          <div className="container-wide">
            <h1 className="font-display text-display-md font-bold text-ivory mb-2 text-center">
              Find exceptional beauty talent
            </h1>
            <p className="text-champagne-400 text-center mb-8">
              12,000+ verified professionals across India
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-obsidian-400" />
                  <input
                    type="text"
                    placeholder="Search by skill, name, or specialization…"
                    className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white dark:bg-obsidian-800 text-obsidian-800 dark:text-ivory placeholder-obsidian-400 border-0 focus:outline-none focus:ring-2 focus:ring-rose-400 shadow-lg text-sm"
                  />
                </div>
                <button className="btn-primary px-6 rounded-2xl shadow-lg">
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="bg-champagne-50 dark:bg-obsidian-900 min-h-screen">
          <div className="container-wide py-8">
            <div className="flex gap-8">

              {/* Sidebar filters */}
              <aside className="hidden lg:block w-72 flex-shrink-0">
                <div className="card p-5 sticky top-24">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-semibold text-obsidian-800 dark:text-ivory flex items-center gap-2">
                      <SlidersHorizontal size={16} className="text-rose-500" />
                      Filters
                    </h3>
                    <button className="text-xs text-rose-500 hover:underline">Clear all</button>
                  </div>

                  {/* Availability */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-obsidian-500 mb-3">Availability</p>
                    <div className="space-y-2">
                      {(['available', 'open_to_offers'] as const).map((status) => {
                        const cfg = availabilityConfig[status];
                        return (
                          <label key={status} className="flex items-center gap-2.5 cursor-pointer group">
                            <input type="checkbox" className="w-4 h-4 rounded accent-rose-500" />
                            <span className={`flex items-center gap-1.5 text-sm ${cfg.color}`}>
                              <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                              {cfg.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-obsidian-500 mb-3">Experience Level</p>
                    <div className="space-y-2">
                      {Object.entries(experienceLevelLabels).map(([key, label]) => (
                        <label key={key} className="flex items-center gap-2.5 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded accent-rose-500" />
                          <span className="text-sm text-obsidian-700 dark:text-champagne-300">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Specializations */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-obsidian-500 mb-3">Specialization</p>
                    <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                      {BEAUTY_SPECIALIZATIONS.slice(0, 14).map((spec) => (
                        <label key={spec} className="flex items-center gap-2.5 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded accent-rose-500" />
                          <span className="text-sm text-obsidian-700 dark:text-champagne-300">{spec}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* City */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-obsidian-500 mb-3">City</p>
                    <select className="input text-sm">
                      <option value="">All cities</option>
                      {INDIAN_CITIES.map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  {/* Verified only */}
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded accent-rose-500" />
                    <span className="text-sm font-medium text-obsidian-700 dark:text-champagne-300">
                      Verified profiles only
                    </span>
                    <CheckCircle size={14} className="text-emerald-500" />
                  </label>
                </div>
              </aside>

              {/* Results */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <p className="text-sm text-obsidian-600 dark:text-champagne-400">
                    Showing <span className="font-semibold text-obsidian-900 dark:text-ivory">6</span> of{' '}
                    <span className="font-semibold text-obsidian-900 dark:text-ivory">12,847</span> professionals
                  </p>
                  <div className="flex items-center gap-3">
                    <button className="btn-ghost btn-sm lg:hidden flex items-center gap-1.5">
                      <Filter size={14} /> Filters
                    </button>
                    <select className="input py-2 text-sm max-w-[160px]">
                      <option>Best Match</option>
                      <option>Profile Score</option>
                      <option>Most Recent</option>
                      <option>Most Viewed</option>
                    </select>
                  </div>
                </div>

                {/* Candidate grid */}
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {DEMO_CANDIDATES.map((candidate) => {
                    const availability = availabilityConfig[candidate.availability_status as keyof typeof availabilityConfig] || availabilityConfig.not_available;
                    return (
                      <div key={candidate.id} className="card card-hover overflow-hidden group">
                        <div className="relative h-20 bg-gradient-to-br from-champagne-200 to-champagne-400 dark:from-obsidian-700 dark:to-obsidian-800">
                          {candidate.is_featured && (
                            <span className="absolute top-3 left-3 badge bg-gradient-rose text-white text-[10px]">
                              ★ Featured
                            </span>
                          )}
                        </div>

                        <div className="px-4 pb-4">
                          <div className="flex items-end justify-between -mt-7 mb-3">
                            <div className="relative">
                              <div className="w-14 h-14 rounded-xl overflow-hidden ring-2 ring-white dark:ring-obsidian-900 shadow-md">
                                <Image
                                  src={candidate.avatar_url!}
                                  alt={candidate.full_name}
                                  width={56}
                                  height={56}
                                  className="object-cover"
                                />
                              </div>
                              <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-obsidian-900 ${availability.dot}`} />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-lg mb-1 ${
                              candidate.profile_score >= 90
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                            }`}>
                              {candidate.profile_score}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 mb-0.5">
                            <h3 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                              {candidate.full_name}
                            </h3>
                            {candidate.verification_status === 'verified' && (
                              <CheckCircle size={13} className="text-emerald-500" />
                            )}
                          </div>
                          <p className="text-xs text-obsidian-600 dark:text-champagne-400 font-medium mb-3">
                            {candidate.professional_title}
                          </p>

                          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3 text-xs text-obsidian-500 dark:text-obsidian-400">
                            <span className="flex items-center gap-1"><MapPin size={10} />{candidate.city}</span>
                            <span className="flex items-center gap-1"><Briefcase size={10} />{candidate.years_experience}y</span>
                            <span className={`flex items-center gap-1 ${availability.color}`}>
                              <Clock size={10} />{availability.label}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {candidate.specializations.slice(0, 2).map((spec) => (
                              <span key={spec} className="badge-rose text-[10px]">{spec}</span>
                            ))}
                          </div>

                          <Link
                            href={`/talent/${candidate.slug}`}
                            className="btn-primary btn-sm w-full justify-center text-xs"
                          >
                            View Profile
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subscribe CTA */}
                <div className="mt-10 card p-8 bg-gradient-to-br from-obsidian-900 to-obsidian-800 text-center">
                  <h3 className="font-display text-xl font-bold text-ivory mb-2">
                    Want to contact candidates?
                  </h3>
                  <p className="text-champagne-400 text-sm mb-4">
                    Subscribe to unlock contact details, advanced filters, and AI matching.
                  </p>
                  <Link href="/pricing" className="btn-primary">
                    View Plans →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
