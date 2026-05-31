import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Target, Globe, Users, Sparkles, ArrowRight, Star, Award } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { STATS, TESTIMONIALS } from '@/lib/seed-data';

export const metadata: Metadata = {
  title: 'About Us -- BeautyConnect',
  description: "We're on a mission to transform beauty industry hiring in India with AI-powered talent matching.",
};

const TEAM = [
  { name: 'Arjun Mehta', role: 'Co-Founder & CEO', bio: 'Former VP at Nykaa, 10+ years in beauty tech.', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
  { name: 'Priya Nair', role: 'Co-Founder & CTO', bio: 'Ex-Google engineer, AI & product specialist.', img: 'https://images.unsplash.com/photo-1494790108755-2616b612b977?w=300&q=80' },
  { name: 'Rahul Singh', role: 'Head of Growth', bio: 'Built partnerships with 500+ salons across India.', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80' },
  { name: 'Aisha Khan', role: 'Head of Operations', bio: 'Former beauty director at BBLUNT & Lakmé.', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80' },
];

const VALUES = [
  { icon: Heart, title: 'Beauty-First', desc: "We deeply understand the beauty industry -- it&apos;s our world too.", color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
  { icon: Target, title: 'Quality Over Quantity', desc: 'We verify every profile. No noise, only serious talent and employers.', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
  { icon: Sparkles, title: 'AI-Powered', desc: 'We use cutting-edge AI to make matching smarter, faster, better.', color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  { icon: Globe, title: 'Built for India', desc: 'Designed for Indian professionals, Indian salons, Indian realities.', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-24 bg-gradient-luxury overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=60"
              alt="Salon"
              fill
              className="object-cover opacity-10"
            />
          </div>
          <div className="container-narrow text-center relative z-10">
            <span className="badge bg-rose-500/20 text-rose-400 px-4 py-2 text-sm font-semibold mb-6 inline-block">
              Our Story
            </span>
            <h1 className="font-display text-display-lg font-bold text-ivory mb-6">
              We're on a mission to
              <br />
              <span className="text-gradient italic">elevate beauty careers</span>
            </h1>
            <p className="text-champagne-400 text-lg leading-relaxed max-w-2xl mx-auto">
              BeautyConnect was born from a simple frustration: India has incredible beauty talent, but finding the right fit -- for both professionals and salons -- was painful, slow, and unreliable. We decided to fix that.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="section bg-ivory dark:bg-obsidian-900">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory mb-4">
                  Started in 2022, from a Mumbai salon
                </h2>
                <div className="space-y-4 text-obsidian-600 dark:text-champagne-400 leading-relaxed">
                  <p>
                    Our co-founders Arjun and Priya spent years working with beauty brands and realized the hiring process was completely broken. Talented artists couldn't get discovered. Salons wasted months on bad hires.
                  </p>
                  <p>
                    We built BeautyConnect with one goal: create a platform that truly understands the beauty industry -- the skills, the artistry, the culture, and the business realities.
                  </p>
                  <p>
                    Today, 12,000+ professionals and 3,200+ salons use BeautyConnect to find their perfect match. We're just getting started.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-luxury">
                  <Image
                    src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80"
                    alt="Beauty professional"
                    width={600}
                    height={400}
                    className="object-cover w-full"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 shadow-glass-md">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="font-bold text-obsidian-800 dark:text-ivory">4.9/5</span>
                    <span className="text-xs text-obsidian-500">Platform rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gradient-rose">
          <div className="container-wide">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {[
                { value: `${STATS.totalCandidates.toLocaleString()}+`, label: 'Verified Professionals' },
                { value: `${STATS.totalSalons.toLocaleString()}+`, label: 'Partner Salons & Spas' },
                { value: `${STATS.successfulHires.toLocaleString()}+`, label: 'Successful Hires' },
                { value: `${STATS.citiesCovered}`, label: 'Cities Covered' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl font-bold text-white mb-1">{s.value}</div>
                  <p className="text-rose-100 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section bg-champagne-50 dark:bg-obsidian-800">
          <div className="container-wide">
            <div className="text-center mb-14">
              <h2 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory">
                What drives us
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((v) => (
                <div key={v.title} className="card p-6 text-center">
                  <div className={`w-12 h-12 rounded-2xl ${v.bg} flex items-center justify-center mx-auto mb-4`}>
                    <v.icon size={22} className={v.color} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-2">{v.title}</h3>
                  <p className="text-sm text-obsidian-600 dark:text-champagne-400">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="section bg-ivory dark:bg-obsidian-900">
          <div className="container-wide">
            <div className="text-center mb-14">
              <h2 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory">
                Meet the team
              </h2>
              <p className="text-obsidian-600 dark:text-champagne-400 mt-2">
                Beauty industry veterans + tech builders, united by a shared vision.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TEAM.map((member) => (
                <div key={member.name} className="card p-5 text-center group">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4 ring-2 ring-champagne-200 dark:ring-obsidian-700 group-hover:ring-rose-400 transition-all">
                    <Image src={member.img} alt={member.name} width={80} height={80} className="object-cover" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-obsidian-900 dark:text-ivory">{member.name}</h3>
                  <p className="text-xs font-medium text-rose-500 mb-2">{member.role}</p>
                  <p className="text-xs text-obsidian-500 dark:text-obsidian-400">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-champagne-50 dark:bg-obsidian-800">
          <div className="container-narrow text-center">
            <h2 className="font-display text-display-sm font-bold text-obsidian-900 dark:text-ivory mb-4">
              Join us on this journey
            </h2>
            <p className="text-obsidian-600 dark:text-champagne-400 mb-8">
              Whether youyou're a beauty professionalapos;re a beauty professional or a salon owner, wewe're here to helpapos;re here to help you thrive.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/auth/candidate" className="btn-primary btn-lg">
                Create Free Profile <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn-secondary btn-lg">
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
