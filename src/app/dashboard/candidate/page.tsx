import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard, User, Camera, Briefcase, Settings, Bell,
  LogOut, Sparkles, Eye, TrendingUp, Star,
  AlertCircle, Plus, ArrowRight, Award, Edit3,
  BarChart3, MessageCircle, Bookmark, ChevronRight
} from 'lucide-react';
import { DEMO_CANDIDATES } from '@/lib/seed-data';
import { availabilityConfig } from '@/lib/utils';

export const metadata: Metadata = { title: 'Candidate Dashboard — BeautyConnect' };

const candidate = DEMO_CANDIDATES[0];

const SIDEBAR_LINKS = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/candidate', active: true },
  { icon: User, label: 'My Profile', href: '/dashboard/candidate/profile' },
  { icon: Camera, label: 'Portfolio', href: '/dashboard/candidate/portfolio' },
  { icon: Briefcase, label: 'Applications', href: '/dashboard/candidate/applications' },
  { icon: Bookmark, label: 'Saved Jobs', href: '/dashboard/candidate/saved' },
  { icon: MessageCircle, label: 'Messages', href: '/dashboard/candidate/messages' },
  { icon: Bell, label: 'Notifications', href: '/dashboard/candidate/notifications' },
  { icon: Settings, label: 'Settings', href: '/dashboard/candidate/settings' },
];

const AI_SUGGESTIONS = [
  { priority: 'high', message: 'Add a professional bio to increase profile views by 60%', action: 'Add Bio', icon: '✍️' },
  { priority: 'medium', message: 'Upload 3 more portfolio pieces to showcase your range', action: 'Upload', icon: '📸' },
  { priority: 'medium', message: 'Add your Instagram handle to build social credibility', action: 'Add Link', icon: '📱' },
  { priority: 'low', message: 'Request endorsements from past employers', action: 'Request', icon: '⭐' },
];

const RECENT_ACTIVITY = [
  { type: 'view', message: 'Labels Luxury Salon viewed your profile', time: '2 hours ago', icon: Eye },
  { type: 'save', message: 'Glow Studio saved your profile', time: '5 hours ago', icon: Bookmark },
  { type: 'view', message: 'Serenity Spa viewed your profile', time: '1 day ago', icon: Eye },
  { type: 'view', message: 'Naturals Salon viewed your profile', time: '2 days ago', icon: Eye },
];

export default function CandidateDashboard() {
  const availability = availabilityConfig[candidate.availability_status as keyof typeof availabilityConfig] || availabilityConfig.not_available;

  return (
    <div className="min-h-screen bg-champagne-50 dark:bg-obsidian-900 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-obsidian-800 border-r border-[var(--border-default)] fixed left-0 top-0 h-full z-40">
        <div className="p-5 border-b border-[var(--border-default)]">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-rose flex items-center justify-center shadow-glow-sm">
              <Sparkles size={13} className="text-white" />
            </div>
            <span className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory">
              Beauty<span className="text-rose-500">Connect</span>
            </span>
          </Link>
        </div>

        {/* User info */}
        <div className="p-4 border-b border-[var(--border-default)]">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl overflow-hidden">
                <Image src={candidate.avatar_url!} alt={candidate.full_name} width={40} height={40} className="object-cover" />
              </div>
              <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-obsidian-800 ${availability.dot}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-obsidian-900 dark:text-ivory truncate">{candidate.full_name}</p>
              <p className="text-xs text-obsidian-500 truncate">{candidate.professional_title}</p>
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
            <h1 className="font-display text-lg font-bold text-obsidian-900 dark:text-ivory">Dashboard</h1>
            <p className="text-xs text-obsidian-500">Welcome back, {candidate.full_name.split(' ')[0]} 👋</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-icon relative text-obsidian-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-obsidian-700">
              <Bell size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>
            <Link href={`/talent/${candidate.slug}`} className="btn-secondary btn-sm">
              View Public Profile
            </Link>
          </div>
        </header>

        <main className="p-6 max-w-6xl mx-auto">
          {/* Profile completion banner */}
          {candidate.profile_score < 100 && (
            <div className="card p-5 bg-gradient-to-r from-rose-50 to-champagne-100 dark:from-rose-900/20 dark:to-obsidian-800 border-rose-200 dark:border-rose-900/30 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle size={16} className="text-rose-500" />
                  <h3 className="font-semibold text-obsidian-800 dark:text-ivory">Complete your profile</h3>
                </div>
                <p className="text-sm text-obsidian-600 dark:text-champagne-400">
                  Your profile is {candidate.profile_score}% complete. Finish it to get 3x more visibility.
                </p>
                <div className="mt-2 h-2 bg-rose-200 dark:bg-rose-900/30 rounded-full overflow-hidden w-64">
                  <div
                    className="h-full bg-gradient-rose rounded-full transition-all duration-500"
                    style={{ width: `${candidate.profile_score}%` }}
                  />
                </div>
              </div>
              <Link href="/dashboard/candidate/profile" className="btn-primary btn-sm flex-shrink-0">
                Complete Profile <ArrowRight size={14} />
              </Link>
            </div>
          )}

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Profile Views', value: candidate.profile_views.toLocaleString(), change: '+24%', icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
              { label: 'Profile Score', value: `${candidate.profile_score}/100`, change: '+5 pts', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
              { label: 'Saved By', value: '18 salons', change: '+3 this week', icon: Bookmark, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
              { label: 'Profile Rank', value: '#142', change: 'Top 2%', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
            ].map((stat) => (
              <div key={stat.label} className="card p-5">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <p className="text-xl font-bold font-display text-obsidian-900 dark:text-ivory">{stat.value}</p>
                <p className="text-xs text-obsidian-500 mt-0.5">{stat.label}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">{stat.change}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* AI Suggestions + Chart */}
            <div className="lg:col-span-2 space-y-5">
              <div className="card p-5">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                    <Sparkles size={16} className="text-rose-500" />
                    AI Profile Suggestions
                  </h2>
                  <span className="badge-rose text-xs">4 tips</span>
                </div>
                <div className="space-y-3">
                  {AI_SUGGESTIONS.map((tip, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-3 rounded-xl border ${
                        tip.priority === 'high'
                          ? 'bg-rose-50 dark:bg-rose-900/10 border-rose-200 dark:border-rose-900/30'
                          : 'bg-champagne-50 dark:bg-obsidian-700/50 border-[var(--border-default)]'
                      }`}
                    >
                      <span className="text-xl flex-shrink-0">{tip.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-obsidian-700 dark:text-champagne-300">{tip.message}</p>
                        {tip.priority === 'high' && (
                          <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">High Impact</span>
                        )}
                      </div>
                      <button className="btn-secondary btn-sm text-xs flex-shrink-0 py-1.5 px-3">
                        {tip.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Views chart */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                    <BarChart3 size={16} className="text-rose-500" />
                    Profile Views (Last 7 days)
                  </h2>
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[42, 67, 55, 89, 76, 112, 98].map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md bg-gradient-rose opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                        style={{ height: `${(v / 112) * 100}%` }}
                        title={`${v} views`}
                      />
                      <span className="text-[9px] text-obsidian-400">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-5">
              {/* Quick actions */}
              <div className="card p-5">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-4">
                  Quick Actions
                </h2>
                <div className="space-y-2">
                  {[
                    { icon: Edit3, label: 'Edit Profile', href: '/dashboard/candidate/profile', color: 'text-blue-500' },
                    { icon: Camera, label: 'Add to Portfolio', href: '/dashboard/candidate/portfolio', color: 'text-rose-500' },
                    { icon: Award, label: 'Add Certification', href: '/dashboard/candidate/profile', color: 'text-amber-500' },
                    { icon: Plus, label: 'Add Work Experience', href: '/dashboard/candidate/profile', color: 'text-emerald-500' },
                  ].map((action) => (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-champagne-50 dark:hover:bg-obsidian-700 transition-colors group"
                    >
                      <div className={`w-8 h-8 rounded-lg bg-champagne-100 dark:bg-obsidian-700 flex items-center justify-center ${action.color}`}>
                        <action.icon size={15} />
                      </div>
                      <span className="text-sm text-obsidian-700 dark:text-champagne-300 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{action.label}</span>
                      <ChevronRight size={14} className="ml-auto text-obsidian-400 group-hover:text-rose-500 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="card p-5">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-3">
                  Availability Status
                </h2>
                <div className="space-y-2">
                  {(Object.entries(availabilityConfig) as [string, { label: string; color: string; dot: string }][]).map(([key, cfg]) => (
                    <label key={key} className="flex items-center gap-2.5 cursor-pointer p-2 rounded-xl hover:bg-champagne-50 dark:hover:bg-obsidian-700 transition-colors">
                      <input
                        type="radio"
                        name="availability"
                        defaultChecked={key === candidate.availability_status}
                        className="accent-rose-500"
                      />
                      <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                      <span className={`text-sm font-medium ${cfg.color}`}>{cfg.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Recent activity */}
              <div className="card p-5">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-4">
                  Recent Activity
                </h2>
                <div className="space-y-3">
                  {RECENT_ACTIVITY.map((activity, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center flex-shrink-0">
                        <activity.icon size={13} className="text-rose-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-obsidian-700 dark:text-champagne-300 leading-snug">{activity.message}</p>
                        <p className="text-[10px] text-obsidian-400 mt-0.5">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
