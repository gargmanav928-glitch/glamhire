import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard, Users, Building2, CreditCard, Settings,
  Shield, FileText, BarChart3, Bell, LogOut, Sparkles,
  TrendingUp, AlertCircle, CheckCircle, XCircle, Eye,
  DollarSign, UserCheck, Crown, Search, MoreHorizontal, Flag, Briefcase
} from 'lucide-react';
import { DEMO_CANDIDATES, DEMO_EMPLOYERS, STATS } from '@/lib/seed-data';
import { formatCurrency } from '@/lib/utils';

export const metadata: Metadata = { title: 'Admin Dashboard — BeautyConnect' };

const SIDEBAR_LINKS = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/admin', active: true },
  { icon: Users, label: 'Candidates', href: '/dashboard/admin/candidates' },
  { icon: Building2, label: 'Employers', href: '/dashboard/admin/employers' },
  { icon: Briefcase, label: 'Job Postings', href: '/dashboard/admin/jobs' },
  { icon: UserCheck, label: 'Verifications', href: '/dashboard/admin/verifications', badge: 14 },
  { icon: CreditCard, label: 'Subscriptions', href: '/dashboard/admin/subscriptions' },
  { icon: DollarSign, label: 'Revenue', href: '/dashboard/admin/revenue' },
  { icon: FileText, label: 'Content', href: '/dashboard/admin/content', badge: 3 },
  { icon: BarChart3, label: 'Analytics', href: '/dashboard/admin/analytics' },
  { icon: Settings, label: 'Platform', href: '/dashboard/admin/settings' },
];

const MONTHLY_REVENUE = [
  { month: 'Jan', revenue: 142000 },
  { month: 'Feb', revenue: 189000 },
  { month: 'Mar', revenue: 221000 },
  { month: 'Apr', revenue: 267000 },
  { month: 'May', revenue: 312000 },
  { month: 'Jun', revenue: 378000 },
];

export default function AdminDashboard() {
  const maxRevenue = Math.max(...MONTHLY_REVENUE.map((r) => r.revenue));

  return (
    <div className="min-h-screen bg-champagne-50 dark:bg-obsidian-900 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-obsidian-900 fixed left-0 top-0 h-full z-40">
        <div className="p-5 border-b border-obsidian-800">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-rose flex items-center justify-center">
              <Sparkles size={13} className="text-white" />
            </div>
            <span className="font-display text-base font-semibold text-ivory">
              Beauty<span className="text-rose-400">Connect</span>
            </span>
          </Link>
          <div className="mt-3 flex items-center gap-2">
            <Shield size={12} className="text-rose-400" />
            <span className="text-[10px] font-semibold text-rose-400 uppercase tracking-wider">Admin Panel</span>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto no-scrollbar">
          {SIDEBAR_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                link.active
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'text-obsidian-400 hover:bg-obsidian-800 hover:text-champagne-300'
              }`}
            >
              <link.icon size={17} />
              <span className="flex-1">{link.label}</span>
              {link.badge && (
                <span className="text-[10px] font-bold bg-rose-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="p-3 border-t border-obsidian-800">
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/20 w-full transition-colors">
            <LogOut size={17} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        {/* Top bar */}
        <header className="bg-white dark:bg-obsidian-800 border-b border-[var(--border-default)] px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="font-display text-lg font-bold text-obsidian-900 dark:text-ivory">Admin Overview</h1>
            <p className="text-xs text-obsidian-500">Platform health at a glance</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-obsidian-400" />
              <input placeholder="Search users, employers…" className="input pl-9 py-2 text-xs w-56" />
            </div>
            <button className="btn-icon relative text-obsidian-500 hover:text-rose-500">
              <Bell size={18} />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] rounded-full flex items-center justify-center">9</span>
            </button>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {/* KPI grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Candidates', value: STATS.totalCandidates.toLocaleString(), change: '+342 today', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
              { label: 'Total Employers', value: STATS.totalSalons.toLocaleString(), change: '+18 today', icon: Building2, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
              { label: 'Monthly Revenue', value: '₹3,78,000', change: '+21% vs last mo.', icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
              { label: 'Active Subscriptions', value: '1,247', change: '94% retention', icon: Crown, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
            ].map((kpi) => (
              <div key={kpi.label} className="card p-5">
                <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center mb-3`}>
                  <kpi.icon size={18} className={kpi.color} />
                </div>
                <p className="text-xl font-bold font-display text-obsidian-900 dark:text-ivory">{kpi.value}</p>
                <p className="text-xs text-obsidian-500">{kpi.label}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">{kpi.change}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Revenue chart */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                  <TrendingUp size={16} className="text-rose-500" /> Monthly Revenue
                </h2>
                <span className="badge-green text-xs">↑ 21% MoM</span>
              </div>
              <div className="flex items-end gap-3 h-40">
                {MONTHLY_REVENUE.map((row) => (
                  <div key={row.month} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg bg-gradient-rose opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group"
                      style={{ height: `${(row.revenue / maxRevenue) * 100}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-obsidian-900 text-ivory text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {formatCurrency(row.revenue)}
                      </div>
                    </div>
                    <span className="text-[10px] text-obsidian-400">{row.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verification queue */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                  <UserCheck size={16} className="text-rose-500" /> Verifications
                </h2>
                <span className="badge-amber text-xs">14 pending</span>
              </div>

              <div className="space-y-3 mb-4">
                {DEMO_CANDIDATES.slice(0, 4).map((candidate) => (
                  <div key={candidate.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-champagne-50 dark:hover:bg-obsidian-700 transition-colors">
                    <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={candidate.avatar_url!} alt={candidate.full_name} width={36} height={36} className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-obsidian-800 dark:text-ivory truncate">{candidate.full_name}</p>
                      <p className="text-[10px] text-obsidian-500 truncate">{candidate.professional_title}</p>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <button className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center hover:bg-emerald-200 transition-colors">
                        <CheckCircle size={13} />
                      </button>
                      <button className="w-7 h-7 rounded-lg bg-red-100 dark:bg-red-900/20 text-red-500 flex items-center justify-center hover:bg-red-200 transition-colors">
                        <XCircle size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/dashboard/admin/verifications" className="btn-secondary btn-sm w-full justify-center text-xs">
                View All 14 Pending
              </Link>
            </div>

            {/* Recent signups */}
            <div className="lg:col-span-2 card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory">Recent Signups</h2>
                <div className="flex gap-2">
                  <button className="badge-rose text-xs cursor-pointer">Candidates</button>
                  <button className="badge-neutral text-xs cursor-pointer">Employers</button>
                </div>
              </div>

              <div className="space-y-2">
                {DEMO_CANDIDATES.map((candidate) => (
                  <div key={candidate.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-champagne-50 dark:hover:bg-obsidian-700 transition-colors">
                    <div className="w-9 h-9 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={candidate.avatar_url!} alt={candidate.full_name} width={36} height={36} className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-obsidian-800 dark:text-ivory truncate">{candidate.full_name}</p>
                        {candidate.verification_status === 'verified' && <CheckCircle size={12} className="text-emerald-500" />}
                      </div>
                      <p className="text-xs text-obsidian-500 truncate">{candidate.city} • {candidate.professional_title}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`badge text-[10px] ${
                        candidate.verification_status === 'verified' ? 'badge-green' :
                        candidate.verification_status === 'pending' ? 'badge-amber' : 'badge-neutral'
                      }`}>
                        {candidate.verification_status}
                      </span>
                      <button className="btn-icon text-obsidian-400 hover:text-obsidian-600 p-1">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* System alerts */}
            <div className="card p-5">
              <h2 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-4 flex items-center gap-2">
                <AlertCircle size={16} className="text-rose-500" /> System Alerts
              </h2>
              <div className="space-y-3">
                {[
                  { type: 'warning', msg: '14 profiles pending verification review', time: 'Now' },
                  { type: 'info', msg: '3 blog posts pending approval', time: '1h ago' },
                  { type: 'success', msg: 'Payment gateway healthy — all systems normal', time: '2h ago' },
                  { type: 'warning', msg: '2 employer accounts flagged for review', time: '5h ago' },
                  { type: 'success', msg: 'Daily backup completed successfully', time: '6h ago' },
                ].map((alert, i) => (
                  <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${
                    alert.type === 'warning' ? 'bg-amber-50 dark:bg-amber-900/10' :
                    alert.type === 'success' ? 'bg-emerald-50 dark:bg-emerald-900/10' :
                    'bg-blue-50 dark:bg-blue-900/10'
                  }`}>
                    <div className="mt-0.5">
                      {alert.type === 'warning' && <AlertCircle size={14} className="text-amber-500" />}
                      {alert.type === 'success' && <CheckCircle size={14} className="text-emerald-500" />}
                      {alert.type === 'info' && <Flag size={14} className="text-blue-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-obsidian-700 dark:text-champagne-300">{alert.msg}</p>
                      <p className="text-[10px] text-obsidian-400 mt-0.5">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
