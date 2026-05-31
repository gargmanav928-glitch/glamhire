import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, MessageCircle, Sparkles } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Contact Us -- BeautyConnect',
  description: 'Get in touch with the BeautyConnect team. We\'re here to help beauty professionals and salons succeed.',
};

const CONTACT_OPTIONS = [
  { icon: Mail, title: 'Email Us', detail: 'hello@beautyconnect.in', sub: 'We reply within 4 hours', href: 'mailto:hello@beautyconnect.in' },
  { icon: Phone, title: 'Call Us', detail: '+91 98765 43210', sub: 'Mon-Sat, 9am-7pm IST', href: 'tel:+919876543210' },
  { icon: MessageCircle, title: 'WhatsApp', detail: '+91 98765 43210', sub: 'Quick support via chat', href: 'https://wa.me/919876543210' },
  { icon: MapPin, title: 'Visit Us', detail: 'Bandra West, Mumbai', sub: 'By appointment only', href: '#' },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 bg-champagne-50 dark:bg-obsidian-900 min-h-screen">
        {/* Hero */}
        <div className="bg-gradient-luxury py-16 px-4 text-center">
          <h1 className="font-display text-display-md font-bold text-ivory mb-3">
            We'd love to hear from you
          </h1>
          <p className="text-champagne-400 max-w-xl mx-auto">
            Whether you have a question, need support, or want to explore a partnership -- our team is always ready to help.
          </p>
        </div>

        <div className="container-wide py-16">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {CONTACT_OPTIONS.map((opt) => (
              <a key={opt.title} href={opt.href} className="card card-hover p-5 text-center group">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-rose-500 transition-colors">
                  <opt.icon size={20} className="text-rose-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-obsidian-800 dark:text-ivory mb-1">{opt.title}</h3>
                <p className="text-sm font-medium text-rose-500">{opt.detail}</p>
                <p className="text-xs text-obsidian-400 mt-1">{opt.sub}</p>
              </a>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div className="card p-8">
              <h2 className="font-display text-xl font-bold text-obsidian-900 dark:text-ivory mb-6">
                Send us a message
              </h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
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
                  <label className="input-label">Email</label>
                  <input type="email" className="input" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="input-label">Phone (optional)</label>
                  <input type="tel" className="input" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="input-label">I am a...</label>
                  <select className="input">
                    <option>Beauty Professional (Candidate)</option>
                    <option>Salon / Employer</option>
                    <option>Press / Media</option>
                    <option>Partner / Investor</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">Subject</label>
                  <input type="text" className="input" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="input-label">Message</label>
                  <textarea
                    className="input min-h-[140px] resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full justify-center py-4">
                  Send Message 🌸
                </button>
              </form>
            </div>

            {/* Info panel */}
            <div className="space-y-6">
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center">
                    <Clock size={18} className="text-rose-500" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory">Support Hours</h3>
                </div>
                <div className="space-y-2">
                  {[
                    { day: 'Monday - Friday', hours: '9:00 AM - 7:00 PM IST' },
                    { day: 'Saturday', hours: '10:00 AM - 4:00 PM IST' },
                    { day: 'Sunday', hours: 'Closed (AI chat available)' },
                  ].map((row) => (
                    <div key={row.day} className="flex justify-between items-center py-2 border-b border-[var(--border-default)] last:border-0">
                      <span className="text-sm text-obsidian-600 dark:text-champagne-400">{row.day}</span>
                      <span className="text-sm font-medium text-obsidian-800 dark:text-ivory">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 bg-gradient-to-br from-obsidian-900 to-obsidian-800 text-ivory">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={16} className="text-rose-400" />
                  <h3 className="font-display text-base font-semibold">24/7 AI Support</h3>
                </div>
                <p className="text-champagne-400 text-sm mb-4">
                  Get instant answers to common questions any time of day with BeautyBot, our AI assistant.
                </p>
                <button className="btn bg-gradient-rose text-white rounded-full text-sm px-5 py-2.5 font-semibold">
                  Chat with BeautyBot →
                </button>
              </div>

              <div className="card p-6">
                <h3 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory mb-3">Quick Links</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Help Center & FAQs', href: '/blog' },
                    { label: 'Candidate Getting Started Guide', href: '/blog' },
                    { label: 'Employer Onboarding Guide', href: '/blog' },
                    { label: 'Subscription & Billing Help', href: '/pricing' },
                    { label: 'Report a Problem', href: '#' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between py-2 text-sm text-obsidian-600 dark:text-champagne-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors border-b border-[var(--border-default)] last:border-0"
                    >
                      {link.label}
                      <span className="text-obsidian-300">→</span>
                    </a>
                  ))}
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
