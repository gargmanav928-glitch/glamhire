import Link from 'next/link';
import { Sparkles, Instagram, Linkedin, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const FOOTER_LINKS = {
  Candidates: [
    { label: 'Create Profile', href: '/auth/candidate' },
    { label: 'Browse Jobs', href: '/talent' },
    { label: 'Career Resources', href: '/blog' },
    { label: 'Profile Tips', href: '/blog' },
    { label: 'Salary Guide', href: '/blog' },
  ],
  Employers: [
    { label: 'Post Jobs', href: '/auth/employer' },
    { label: 'Search Talent', href: '/talent' },
    { label: 'Pricing Plans', href: '/pricing' },
    { label: 'Employer Guide', href: '/blog' },
    { label: 'Success Stories', href: '/about' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/about' },
    { label: 'Press', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Refund Policy', href: '/refunds' },
  ],
};

const SOCIAL_LINKS = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian-900 dark:bg-obsidian-900 text-champagne-300">
      {/* Top CTA strip */}
      <div className="bg-gradient-rose">
        <div className="container-wide py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-semibold text-white">
              Ready to transform your beauty career?
            </h3>
            <p className="text-rose-100 text-sm mt-1">
              Join 12,000+ beauty professionals on India's #1 talent platform.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href="/auth/candidate"
              className="btn bg-white text-rose-600 hover:bg-rose-50 font-semibold shadow-lg hover:shadow-xl px-6 py-3 rounded-full text-sm"
            >
              Create Free Profile
            </Link>
            <Link
              href="/pricing"
              className="btn border-2 border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-full text-sm"
            >
              Hire Talent
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">

          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-rose flex items-center justify-center shadow-glow-sm">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-display text-xl font-semibold text-ivory">
                Beauty<span className="text-rose-400">Connect</span>
              </span>
            </Link>
            <p className="text-sm text-obsidian-400 leading-relaxed mb-6 max-w-xs">
              India's premier platform connecting beauty professionals with the country's finest salons, spas, and wellness brands.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-obsidian-400">
                <Mail size={14} className="text-rose-400" />
                hello@beautyconnect.in
              </div>
              <div className="flex items-center gap-2 text-sm text-obsidian-400">
                <Phone size={14} className="text-rose-400" />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2 text-sm text-obsidian-400">
                <MapPin size={14} className="text-rose-400" />
                Mumbai, Maharashtra, India
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-obsidian-800 hover:bg-rose-500 flex items-center justify-center text-obsidian-400 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-ivory font-semibold text-sm mb-4 tracking-wide">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-obsidian-400 hover:text-rose-400 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-obsidian-800">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-obsidian-500">
            © {new Date().getFullYear()} BeautyConnect Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-obsidian-500">Made with ♥ in India</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded overflow-hidden">
                <div className="h-1.5 bg-orange-500" />
                <div className="h-1 bg-white" />
                <div className="h-1.5 bg-green-600" />
              </div>
              <span className="text-xs text-obsidian-500">Proudly Indian</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
