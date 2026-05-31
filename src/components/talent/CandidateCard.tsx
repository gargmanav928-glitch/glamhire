'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Star, Eye, CheckCircle, Clock, Briefcase, BookmarkPlus } from 'lucide-react';
import { cn, formatSalaryRange, getAvatarUrl, availabilityConfig, experienceLevelLabels } from '@/lib/utils';
import type { CandidateProfile } from '@/types';

interface CandidateCardProps {
  candidate: Partial<CandidateProfile>;
  showSalary?: boolean;
  showContact?: boolean;
  onSave?: (id: string) => void;
  isSaved?: boolean;
  className?: string;
}

export default function CandidateCard({
  candidate,
  showSalary = false,
  showContact = false,
  onSave,
  isSaved = false,
  className,
}: CandidateCardProps) {
  const statusKey = (candidate.availability_status ?? 'not_available') as keyof typeof availabilityConfig;
  const availability = availabilityConfig[statusKey] ?? availabilityConfig.not_available;
  const avatarSrc = getAvatarUrl(candidate.avatar_url, candidate.full_name);

  // silence unused-var warning
  void experienceLevelLabels;

  return (
    <div className={cn('card card-hover group overflow-hidden', className)}>
      {/* Cover */}
      <div className="relative h-20 bg-gradient-to-br from-champagne-200 to-champagne-400 dark:from-obsidian-700 dark:to-obsidian-800">
        {candidate.is_featured && (
          <div className="absolute top-3 left-3">
            <span className="badge bg-gradient-rose text-white text-[10px] shadow-glow-sm">
              <Star size={10} fill="white" />
              Featured
            </span>
          </div>
        )}
        {onSave && (
          <button
            onClick={() => onSave(candidate.id!)}
            className={cn(
              'absolute top-3 right-3 btn-icon text-sm shadow-md transition-all',
              isSaved
                ? 'bg-rose-500 text-white shadow-glow-sm'
                : 'bg-white/80 backdrop-blur text-obsidian-600 hover:bg-rose-500 hover:text-white'
            )}
            aria-label={isSaved ? 'Unsave candidate' : 'Save candidate'}
          >
            <BookmarkPlus size={14} />
          </button>
        )}
      </div>

      <div className="px-5 pb-5">
        {/* Avatar + score */}
        <div className="flex items-end justify-between -mt-8 mb-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white dark:ring-obsidian-900 shadow-md">
              <Image src={avatarSrc} alt={candidate.full_name || 'Profile'} width={64} height={64} className="object-cover" />
            </div>
            <span
              className={cn('absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white dark:border-obsidian-900', availability.dot)}
              title={availability.label}
            />
          </div>
          <div className={cn(
            'score-ring',
            (candidate.profile_score ?? 0) >= 90
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
              : (candidate.profile_score ?? 0) >= 75
              ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
              : 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
          )}>
            {candidate.profile_score ?? 0}
          </div>
        </div>

        {/* Name & title */}
        <div className="mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="font-display text-lg font-semibold text-obsidian-900 dark:text-ivory group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
              {candidate.full_name}
            </h3>
            {candidate.verification_status === 'verified' && (
              <CheckCircle size={15} className="text-emerald-500 flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-obsidian-600 dark:text-champagne-400 font-medium">
            {candidate.professional_title}
          </p>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-4">
          {candidate.city && (
            <span className="flex items-center gap-1 text-xs text-obsidian-500 dark:text-obsidian-400">
              <MapPin size={11} />{candidate.city}
            </span>
          )}
          {candidate.years_experience !== undefined && (
            <span className="flex items-center gap-1 text-xs text-obsidian-500 dark:text-obsidian-400">
              <Briefcase size={11} />{candidate.years_experience}y exp
            </span>
          )}
          <span className={cn('flex items-center gap-1 text-xs', availability.color)}>
            <Clock size={11} />{availability.label}
          </span>
          {candidate.profile_views !== undefined && (
            <span className="flex items-center gap-1 text-xs text-obsidian-400">
              <Eye size={11} />{candidate.profile_views.toLocaleString()} views
            </span>
          )}
        </div>

        {/* Specializations */}
        {candidate.specializations && candidate.specializations.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {candidate.specializations.slice(0, 3).map((spec) => (
              <span key={spec} className="badge-rose text-[11px]">{spec}</span>
            ))}
            {candidate.specializations.length > 3 && (
              <span className="badge-neutral text-[11px]">+{candidate.specializations.length - 3}</span>
            )}
          </div>
        )}

        {/* Salary */}
        {showSalary && (candidate.expected_salary_min || candidate.expected_salary_max) && (
          <div className="mb-4 px-3 py-2 bg-champagne-50 dark:bg-obsidian-800 rounded-xl">
            <p className="text-xs text-obsidian-500 mb-0.5">Expected Salary</p>
            <p className="text-sm font-semibold text-obsidian-800 dark:text-champagne-200">
              {formatSalaryRange(candidate.expected_salary_min, candidate.expected_salary_max)}
              <span className="text-xs font-normal text-obsidian-400 ml-1">/month</span>
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <Link href={`/talent/${candidate.slug ?? candidate.id}`} className="flex-1 btn-secondary btn-sm justify-center text-xs">
            View Profile
          </Link>
          {showContact && (
            <Link href={`/talent/${candidate.slug ?? candidate.id}`} className="flex-1 btn-primary btn-sm justify-center text-xs">
              Contact
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
