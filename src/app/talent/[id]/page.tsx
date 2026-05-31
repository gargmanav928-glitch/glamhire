import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin, Briefcase, CheckCircle, Clock, Mail,
  Award, Camera, ArrowLeft, Share2, BookmarkPlus, Eye
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { DEMO_CANDIDATES } from '@/lib/seed-data';
import { availabilityConfig, experienceLevelLabels, formatSalaryRange } from '@/lib/utils';

interface PageProps {
  params: { id: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const candidate = DEMO_CANDIDATES.find(
    (c) => c.slug === params.id || c.id === params.id
  );
  return {
    title: candidate
      ? `${candidate.full_name} — ${candidate.professional_title} | BeautyConnect`
      : 'Candidate Profile | BeautyConnect',
    description: candidate?.bio ?? 'View beauty professional profile on BeautyConnect',
  };
}

export default function CandidateProfilePage({ params }: PageProps) {
  const candidate =
    DEMO_CANDIDATES.find((c) => c.slug === params.id || c.id === params.id) ||
    DEMO_CANDIDATES[0];

  const availability =
    availabilityConfig[candidate.availability_status as keyof typeof availabilityConfig] ||
    availabilityConfig.not_available;

  return (
    <>
      <Navbar />
      <main className="pt-20 bg-champagne-50 dark:bg-obsidian-900 min-h-screen">
        {/* Cover */}
        <div className="relative h-48 md:h-64 bg-gradient-to-br from-champagne-300 to-rose-200 dark:from-obsidian-700 dark:to-obsidian-800">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1400&q=70"
            alt="Cover"
            fill
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <Link href="/talent" className="absolute top-6 left-4 btn-icon bg-white/20 backdrop-blur text-white hover:bg-white/30">
            <ArrowLeft size={18} />
          </Link>
          <div className="absolute top-6 right-4 flex gap-2">
            <button className="btn-icon bg-white/20 backdrop-blur text-white hover:bg-white/30">
              <Share2 size={16} />
            </button>
            <button className="btn-icon bg-white/20 backdrop-blur text-white hover:bg-rose-500">
              <BookmarkPlus size={16} />
            </button>
          </div>
        </div>

        <div className="container-wide pb-16">
          <div className="grid lg:grid-cols-3 gap-8 -mt-12 relative z-10">

            {/* Main profile */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6">
                <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-5">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden ring-4 ring-white dark:ring-obsidian-900 shadow-lg">
                      <Image
                        src={candidate.avatar_url!}
                        alt={candidate.full_name}
                        width={96}
                        height={96}
                        className="object-cover"
                      />
                    </div>
                    <span className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white dark:border-obsidian-900 ${availability.dot}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h1 className="font-display text-2xl font-bold text-obsidian-900 dark:text-ivory">
                        {candidate.full_name}
                      </h1>
                      {candidate.verification_status === 'verified' && (
                        <span className="verified-badge">
                          <CheckCircle size={12} /> Verified
                        </span>
                      )}
                    </div>
                    <p className="text-obsidian-600 dark:text-champagne-400 font-medium mb-2">
                      {candidate.professional_title}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-obsidian-500 dark:text-obsidian-400">
                      <span className="flex items-center gap-1"><MapPin size={13} />{candidate.city}</span>
                      <span className="flex items-center gap-1"><Briefcase size={13} />{candidate.years_experience} years exp.</span>
                      <span className={`flex items-center gap-1 font-medium ${availability.color}`}>
                        <Clock size={13} />{availability.label}
                      </span>
                      <span className="flex items-center gap-1"><Eye size={13} />{candidate.profile_views.toLocaleString()} views</span>
                    </div>
                  </div>

                  <div className={`score-ring w-16 h-16 text-lg flex-shrink-0 ${
                    candidate.profile_score >= 90
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {candidate.profile_score}
                  </div>
                </div>

                {candidate.tagline && (
                  <p className="text-sm italic text-obsidian-600 dark:text-champagne-400 border-l-2 border-rose-400 pl-3 mb-4">
                    &quot;{candidate.tagline}&quot;
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {candidate.specializations.map((spec) => (
                    <span key={spec} className="badge-rose">{spec}</span>
                  ))}
                </div>
              </div>

              {/* About */}
              {candidate.bio && (
                <div className="card p-6">
                  <h2 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-3">About</h2>
                  <p className="text-sm text-obsidian-700 dark:text-champagne-300 leading-relaxed">{candidate.bio}</p>
                </div>
              )}

              {/* Skills */}
              <div className="card p-6">
                <h2 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-4">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill) => (
                    <span key={skill} className="badge-neutral">{skill}</span>
                  ))}
                </div>
              </div>

              {/* Portfolio */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory flex items-center gap-2">
                    <Camera size={18} className="text-rose-500" /> Portfolio
                  </h2>
                  <span className="badge-neutral">6 works</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=70',
                    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=70',
                    'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=70',
                    'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&q=70',
                    'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&q=70',
                    'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&q=70',
                  ].map((url, i) => (
                    <div key={i} className="aspect-square rounded-xl overflow-hidden group cursor-pointer">
                      <Image
                        src={url}
                        alt={`Portfolio ${i + 1}`}
                        width={200}
                        height={200}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="card p-5 border-rose-200 dark:border-rose-900/50">
                <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory mb-1">
                  Interested in hiring?
                </h3>
                <p className="text-xs text-obsidian-500 mb-4">
                  Subscribe to access contact details and reach out directly.
                </p>
                <Link href="/pricing" className="btn-primary w-full justify-center mb-2">
                  <Mail size={16} /> Contact Candidate
                </Link>
                <button className="btn-secondary w-full justify-center btn-sm">
                  <BookmarkPlus size={15} /> Save Profile
                </button>
              </div>

              <div className="card p-5">
                <h3 className="font-semibold text-obsidian-800 dark:text-ivory mb-4 text-sm">Profile Details</h3>
                <dl className="space-y-3">
                  {[
                    { label: 'Experience', value: `${candidate.years_experience} years` },
                    { label: 'Level', value: experienceLevelLabels[candidate.experience_level] ?? candidate.experience_level },
                    { label: 'Expected Salary', value: formatSalaryRange(candidate.expected_salary_min, candidate.expected_salary_max) + '/mo' },
                    { label: 'Profile Score', value: `${candidate.profile_score}/100` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center">
                      <dt className="text-xs text-obsidian-500">{label}</dt>
                      <dd className="text-sm font-semibold text-obsidian-800 dark:text-champagne-200">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="card p-5">
                <h3 className="font-semibold text-obsidian-800 dark:text-ivory mb-4 text-sm flex items-center gap-1.5">
                  <Award size={15} className="text-rose-500" /> Certifications
                </h3>
                <div className="space-y-3">
                  {[
                    { name: 'CIDESCO International', year: '2019' },
                    { name: 'TONI&GUY Academy', year: '2021' },
                    { name: 'VLCC Bridal Specialist', year: '2022' },
                  ].map((cert) => (
                    <div key={cert.name} className="flex items-start gap-2">
                      <CheckCircle size={13} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-obsidian-800 dark:text-champagne-200">{cert.name}</p>
                        <p className="text-xs text-obsidian-400">{cert.year}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link href="/talent" className="btn-ghost w-full justify-center flex">
                <ArrowLeft size={16} /> Back to search
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
