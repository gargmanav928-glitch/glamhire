'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, Sparkles, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Find Talent', href: '/talent' },
  { label: 'For Candidates', href: '/auth/candidate', highlight: false },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  {
    label: 'Company',
    href: '#',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(null);
  }, [pathname]);

  const isHome = pathname === '/';
  const isDark = mounted && theme === 'dark';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled || !isHome
          ? 'glass border-b border-[var(--border-default)] py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container-wide flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-rose flex items-center justify-center shadow-glow-sm group-hover:scale-110 transition-transform duration-300">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight text-obsidian-900 dark:text-ivory">
            Beauty<span className="text-rose-500">Connect</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.label} className="relative">
                <button
                  onMouseEnter={() => setDropdownOpen(link.label)}
                  onMouseLeave={() => setDropdownOpen(null)}
                  className={cn(
                    'flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                    'text-obsidian-600 dark:text-champagne-300 hover:text-rose-600 dark:hover:text-rose-400'
                  )}
                >
                  {link.label}
                  <ChevronDown
                    size={14}
                    className={cn(
                      'transition-transform duration-200',
                      dropdownOpen === link.label ? 'rotate-180' : ''
                    )}
                  />
                </button>

                {dropdownOpen === link.label && (
                  <div
                    onMouseEnter={() => setDropdownOpen(link.label)}
                    onMouseLeave={() => setDropdownOpen(null)}
                    className="absolute top-full left-0 pt-2"
                  >
                    <div className="glass rounded-2xl border border-[var(--border-default)] shadow-glass-md overflow-hidden min-w-[160px]">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-3 text-sm text-obsidian-700 dark:text-champagne-300 hover:bg-rose-50 dark:hover:bg-obsidian-800 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  pathname === link.href
                    ? 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20'
                    : 'text-obsidian-600 dark:text-champagne-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50/50 dark:hover:bg-obsidian-800'
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="btn-icon text-obsidian-500 dark:text-champagne-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-obsidian-800"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          <Link
            href="/auth/employer"
            className="btn-secondary btn-sm"
          >
            For Salons
          </Link>

          <Link
            href="/auth/candidate"
            className="btn-primary btn-sm"
          >
            Join Free
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          {mounted && (
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="btn-icon text-obsidian-500 dark:text-champagne-400"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="btn-icon text-obsidian-600 dark:text-champagne-400"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="glass border-t border-[var(--border-default)] px-4 py-6 space-y-1">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <div key={link.label}>
                <p className="px-4 py-2 text-xs font-semibold uppercase tracking-widest text-obsidian-400 dark:text-obsidian-500">
                  {link.label}
                </p>
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="nav-item pl-6"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'nav-item',
                  pathname === link.href && 'nav-item-active'
                )}
              >
                {link.label}
              </Link>
            )
          )}

          <div className="pt-4 grid grid-cols-2 gap-3">
            <Link href="/auth/employer" className="btn-secondary btn-sm justify-center">
              For Salons
            </Link>
            <Link href="/auth/candidate" className="btn-primary btn-sm justify-center">
              Join Free
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
