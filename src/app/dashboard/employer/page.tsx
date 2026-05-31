import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard, Search, Bookmark, Briefcase, CreditCard,
  Settings, Bell, LogOut, Sparkles, Users, Eye, TrendingUp,
  CheckCircle, Clock, MapPin, BarChart3, Zap, Crown, Plus, ChevronRight
} from 'lucide-react';
import { DEMO_CANDIDATES, DEMO_EMPLOYERS } from '@/lib/seed-data';
import { availabilityConfig } from '@/lib/utils';

export const metadata: Metadata = { title: 'Employer Dashboard — BeautyConnect' };

const employer = DEMO_EMPLOYERS[0];

const SIDEBAR_LINKS = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/employer', active: true },
  { icon: Search, label: 'Search Talent', href: '/talent' },
  { icon: Bookmark, label: 'Saved Candidates', href: '/dashboard/employer/saved' },
  { icon: Briefcase, label: 'Job Postings', href: '/dashboard/employer/jobs' },
  { icon: Users, label: 'Hiring Pipeline', href: '/dashboard/employer/pipeline' },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/employer/analytics' },
  { icon: CreditCard, label: 'Subscription', href: '/dashboard/employer/billing' },
  { icon: Settings, label: 'Settings', href: '/dashboard/employer/settings' },
];

const PIPELINE_STAGES = [
  { label: 'Shortlisted', count: 12, color: 'bg-blue-500' },
  { label: 'Contacted', count: 7, color: 'bg-amber-500' },
  { label: 'Interview', count: 4, color: 'bg-purple-500' },
  { label: 'Offered', count: 2, color: 'bg-emerald-500' },
];

export default function EmployerDashboard() {
  return (
    <div className="min-h-screen bg-champagne-50 dark:bg-obsidian-900 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-obsidian-800 border-r border-[var(--border-default)] fixed left-0 top-0 h-full z-40">
        <div className="p-5 border-b border-[var(--border-default)]">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-rose flex items-center justify-center">
              <Sparkles size={13} className="text-white" />
            </div>
            <span className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory">
              Beauty<span className="text-rose-500">Connect</span>
            </span>
          </Link>
        </div>

        {/* Employer info */}
        <div className="p-4 border-b border-[var(--border-default)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-champagne-200 dark:bg-obsidian-700 flex items-center justify-center">
              <span className="text-lg font-bold text-rose-500">L</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-obsidian-900 dark:text-ivory truncate">{employer.business_name}</p>
              <div className="flex items-center gap-1">
                <Crown size={10} className="text-amber-500" />
                <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 uppercase">Enterprise</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto no-scrollbar">
          {SIDEBAR_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={`nav-item ${link.active ? 'nav-item-active' : ''}`}>
              <link.icon size={17} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-[var(--border-default)]">
          <button className="nav-item w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-600">
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="bg-white dark:bg-obsidian-800 border-b border-[var(--border-default)] px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="font-display text-lg font-bold text-obsidian-900 dark:text-ivory">Employer Dashboard</h1>
            <p className="text-xs text-obsidian-500">Welcome back, {employer.business_name} 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-icon relative text-obsidian-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-obsidian-700">
              <Bell size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">5</span>
            </button>
            <Link href="/talent" className="btn-primary btn-sm">
              <Search size={14} /> Search Talent
            </Link>
          </div>
        </header>

        <main className="p-6 max-w-6xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Candidates Viewed', value: '247', sub: 'This month', icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
              { label: 'Saved Profiles', value: '34', sub: '12 new this week', icon: Bookmark, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
              { label: 'Active Jobs', value: '6', sub: '2 urgent', icon: Briefcase, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
              { label: 'Hires This Month', value: '3', sub: 'Avg 4.2 days', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            ].map((stat) => (
              <div key={stat.label} className="card p-5">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <p className="text-xl font-bold font-display text-obsidian-900 dark:text-ivory">{stat.value}</p>
                <p className="text-xs text-obsidian-500 mt-0.5">{stat.label}</p>
                <p className="text-xs text-obsidian-400 mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              {/* AI Recommended Candidates */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                    <Zap size={16} className="text-rose-500" />
                    AI-Recommended Candidates
                  </h2>
                  <Link href="/talent" className="text-xs text-rose-500 hover:underline flex items-center gap-1">
                    View all <ChevronRight size={12} />
                  </Link>
                </div>
                <div className="space-y-3">
                  {DEMO_CANDIDATES.slice(0, 4).map((candidate) => {
                    const avail = availabilityConfig[candidate.availability_status as keyof typeof availabilityConfig] || availabilityConfig.not_available;
                    return (
                      <div key={candidate.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-champagne-50 dark:hover:bg-obsidian-700 transition-colors group cursor-pointer">
                        <div className="relative flex-shrink-0">
                          <div className="w-12 h-12 rounded-xl overflow-hidden">
                            <Image src={candidate.avatar_url!} alt={candidate.full_name} width={48} height={48} className="object-cover" />
                          </div>
                          <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-obsidian-700 ${avail.dot}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-semibold text-obsidian-800 dark:text-ivory truncate group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                              {candidate.full_name}
                            </p>
                            {candidate.verification_status === 'verified' && (
                              <CheckCircle size={12} className="text-emerald-500 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-obsidian-500 truncate">{candidate.professional_title}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[10px] text-obsidian-400 flex items-center gap-1">
                              <MapPin size={9} />{candidate.city}
                            </span>
                            <span className={`text-[10px] flex items-center gap-1 ${avail.color}`}>
                              <Clock size={9} />{avail.label}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                            candidate.profile_score >= 90
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                          }`}>
                            {candidate.profile_score}
                          </span>
                          <Link href={`/talent/${candidate.slug}`} className="btn-secondary btn-sm text-xs py-1.5">
                            View
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hiring Pipeline */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                    <BarChart3 size={16} className="text-rose-500" />
                    Hiring Pipeline
                  </h2>
                  <button className="btn-secondary btn-sm text-xs py-1.5">Manage</button>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {PIPELINE_STAGES.map((stage) => (
                    <div key={stage.label} className="text-center">
                      <div className="card p-3 mb-2">
                        <div className={`w-3 h-3 rounded-full ${stage.color} mx-auto mb-1`} />
                        <p className="text-xl font-bold font-display text-obsidian-900 dark:text-ivory">{stage.count}</p>
                        <p className="text-[10px] text-obsidian-500">{stage.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex h-3 rounded-full overflow-hidden mt-3">
                  {PIPELINE_STAGES.map((stage, i) => (
                    <div key={i} className={`${stage.color} transition-all`} style={{ width: `${(stage.count / 25) * 100}%` }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-5">
              {/* Subscription */}
              <div className="card p-5 bg-gradient-to-br from-obsidian-900 to-obsidian-800 text-ivory">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Crown size={16} className="text-amber-400" />
                    <span className="font-semibold text-sm">Enterprise Plan</span>
                  </div>
                  <span className="badge bg-amber-400/20 text-amber-400 text-[10px] px-2 py-0.5">Active</span>
                </div>
                <p className="text-xs text-champagne-400 mb-4">Renews Dec 31, 2024</p>
                <div className="space-y-2 mb-4">
                  {[
                    { label: 'Candidate Views', value: '247 / ∞' },
                    { label: 'Saved Profiles', value: '34 / ∞' },
                    { label: 'Active Jobs', value: '6 / ∞' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between text-xs">
                      <span className="text-champagne-400">{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>
                <Link href="/dashboard/employer/billing" className="btn bg-rose-500 hover:bg-rose-600 text-white rounded-full text-xs px-4 py-2 w-full justify-center flex">
                  Manage Subscription
                </Link>
              </div>

              {/* Post a job */}
              <div className="card p-5 border-rose-200 dark:border-rose-900/30 bg-rose-50 dark:bg-rose-900/10">
                <h3 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-1 flex items-center gap-2">
                  <Plus size={16} className="text-rose-500" /> Post a Job
                </h3>
                <p className="text-xs text-obsidian-500 dark:text-champagne-400 mb-3">
                  Use AI to generate the perfect job description in seconds.
                </p>
                <Link href="/dashboard/employer/jobs/new" className="btn-primary btn-sm w-full justify-center">
                  <Zap size={14} /> AI Job Generator
                </Link>
              </div>

              {/* Quick stats */}
              <div className="card p-5">
                <h3 className="font-semibold text-obsidian-800 dark:text-ivory mb-3 text-sm">This Month</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Profiles Unlocked', value: '18', icon: '🔓' },
                    { label: 'Messages Sent', value: '24', icon: '💬' },
                    { label: 'Interviews Scheduled', value: '8', icon: '📅' },
                    { label: 'Offers Extended', value: '3', icon: '🤝' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-xs text-obsidian-600 dark:text-champagne-400 flex items-center gap-2">
                        <span>{item.icon}</span> {item.label}
                      </span>
                      <span className="text-sm font-bold text-obsidian-800 dark:text-ivory">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI tip */}
              <div className="card p-5 bg-gradient-to-br from-rose-50 to-champagne-100 dark:from-rose-900/10 dark:to-obsidian-800 border-rose-200 dark:border-rose-900/30">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp size={15} className="text-rose-500" />
                  <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">AI Insight</span>
                </div>
                <p className="text-xs text-obsidian-600 dark:text-champagne-400 leading-relaxed">
                  Salons that post jobs with salary ranges get <strong>3.4x more</strong> qualified applicants. Add salary to your next posting!
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
