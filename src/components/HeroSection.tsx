import { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Play, SlidersHorizontal } from 'lucide-react';
import { StateCode, StudentProfile } from '../types/career';
import { VerificationBadge } from './VerificationBadge';

interface HeroSectionProps {
  activeState: StateCode;
  profile: StudentProfile;
  selectedPathwayTitle: string;
  roadmapProgressPct: number;
  completedMilestonesCount: number;
  totalMilestonesCount: number;
  onRunDemo: () => void;
  onOpenOnboarding: () => void;
  onExploreEligibility: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_career_architecture_1796302954937.jpg';

export function HeroSection({
  activeState,
  profile,
  selectedPathwayTitle,
  roadmapProgressPct,
  completedMilestonesCount,
  totalMilestonesCount,
  onRunDemo,
  onOpenOnboarding,
  onExploreEligibility,
}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span>Telangana &amp; Andhra Pradesh Career OS</span>
                <span aria-hidden="true">·</span>
                <span>Zero-Fabrication Verified Portals</span>
                <VerificationBadge variant="verified" />
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Navigate Class 10 to First Job Across Telangana &amp; Andhra Pradesh with Verified Rules
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                Compare MPC, BiPC, and Polytechnic Diploma pathways using official TGCHE, APSCHE,
                SBTET, and NTA eligibility criteria—paired with an 8-stage execution roadmap, free
                NPTEL/SWAYAM learning plans, and clear parent summaries.
              </p>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onRunDemo}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Run Demo: Class 10 Student (Telangana – MPC vs. BiPC)</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenOnboarding}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Customize Student Profile</span>
                </button>

                <button
                  type="button"
                  onClick={onExploreEligibility}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-blue-700 hover:text-blue-900 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Inspect Verified Eligibility Rules</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-800">
                Interest- &amp; Goal-Aligned Guidance Only:
              </strong>{' '}
              Pathways are mapped from your declared subjects and interests to official TG/AP/National
              rules—never presented as psychometric certifications or cutoff guarantees.
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[340px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Students exploring engineering drafting tools and biological sciences microscopy in a modern studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-6 text-center">
                  <Compass className="h-10 w-10 text-blue-700 mb-3" aria-hidden="true" />
                  <p className="font-display text-base font-semibold text-slate-900">
                    Telangana &amp; Andhra Pradesh Career Studio
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    MPC · BiPC · Polytechnic Lateral Entry · Verified State Portals
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-4 text-white">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Active Profile</span>
                  <span aria-hidden="true">·</span>
                  <span>{profile.isDemoProfile ? 'Demo Preset Loaded' : 'Custom Student Profile'}</span>
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-white">
                  {profile.studentName}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary KPI strip below the hero split */}
        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500">Active State Rulebook</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900">
              {activeState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {activeState === 'TG'
                ? 'TGCHE · TGBIE · SBTET · ePASS'
                : 'APSCHE · BIEAP · SBTET · Jnanabhumi'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500">Education Stage</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 truncate">
              {profile.educationLevel}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">
              {profile.marksSkipped ? 'Marks skipped (unbiased mode)' : 'Subject marks provided'}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500">Primary Track Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-slate-900 truncate" title={selectedPathwayTitle}>
              {selectedPathwayTitle}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">Switchable with Agent confirmation</p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500">8-Stage Roadmap Progress</p>
            <p className="mt-1 font-mono text-base font-semibold text-slate-900 tabular-nums">
              {roadmapProgressPct}% ({completedMilestonesCount}/{totalMilestonesCount} milestones)
            </p>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-blue-700 transition-all duration-200"
                style={{ width: `${roadmapProgressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
