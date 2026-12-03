import { ArrowUpRight, GitBranch, ShieldCheck, Users } from 'lucide-react';
import {
  CareerPathway,
  MissingDataAdvisory,
  StateCode,
  StudentProfile,
} from '../types/career';
import { NON_PSYCHOMETRIC_NOTICE, VERIFIED_PORTALS } from '../data/knowledgeBase';
import { VerificationBadge } from './VerificationBadge';

interface SupportHubProps {
  activeState: StateCode;
}

export function SupportHub({ activeState }: SupportHubProps) {
  const tgPortals = VERIFIED_PORTALS.filter((p) => p.state === 'TG');
  const apPortals = VERIFIED_PORTALS.filter((p) => p.state === 'AP');
  const nationalPortals = VERIFIED_PORTALS.filter((p) => p.state === 'National');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Telangana &amp; Andhra Pradesh Official Support Hub
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Side-by-side directory of verified official portals for admissions, intermediate
            boards, polytechnics, and scholarships.
          </p>
        </div>
        <VerificationBadge variant="verified" />
      </div>

      {/* Side-by-side TG & AP Portals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div
          className={`rounded-xl border bg-white p-6 space-y-4 ${
            activeState === 'TG' ? 'border-blue-700' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Telangana (TG) Official Portals
              </h3>
              <p className="text-xs text-slate-500">TGCHE · SBTET TG · TGBIE · ePASS</p>
            </div>
            {activeState === 'TG' && (
              <span className="text-xs font-semibold text-blue-700">Selected State</span>
            )}
          </div>

          <div className="divide-y divide-slate-100">
            {tgPortals.map((portal) => (
              <div key={portal.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-900">{portal.name}</p>
                  <VerificationBadge variant="verified" />
                </div>
                <p className="text-xs text-slate-500">{portal.authority}</p>
                <p className="text-xs text-slate-700">{portal.purpose}</p>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>{portal.url}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`rounded-xl border bg-white p-6 space-y-4 ${
            activeState === 'AP' ? 'border-blue-700' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Andhra Pradesh (AP) Official Portals
              </h3>
              <p className="text-xs text-slate-500">APSCHE · SBTET AP · BIEAP · Jnanabhumi</p>
            </div>
            {activeState === 'AP' && (
              <span className="text-xs font-semibold text-blue-700">Selected State</span>
            )}
          </div>

          <div className="divide-y divide-slate-100">
            {apPortals.map((portal) => (
              <div key={portal.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-900">{portal.name}</p>
                  <VerificationBadge variant="verified" />
                </div>
                <p className="text-xs text-slate-500">{portal.authority}</p>
                <p className="text-xs text-slate-700">{portal.purpose}</p>
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  <span>{portal.url}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* National Portals */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900">
          National Examination Authorities
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {nationalPortals.map((portal) => (
            <div key={portal.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold text-slate-900">{portal.name}</p>
                <VerificationBadge variant="verified" />
              </div>
              <p className="text-xs text-slate-600">{portal.purpose}</p>
              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
              >
                <span>{portal.url}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface ParentDashboardProps {
  profile: StudentProfile;
  activeState: StateCode;
  pathways: CareerPathway[];
  selectedPathwayId: string;
  roadmapProgressPct: number;
  completedMilestonesCount: number;
  totalMilestonesCount: number;
  missingAdvisories: MissingDataAdvisory[];
  onSwitchToStudentView: () => void;
}

export function ParentDashboard({
  profile,
  activeState,
  pathways,
  selectedPathwayId,
  roadmapProgressPct,
  completedMilestonesCount,
  totalMilestonesCount,
  missingAdvisories,
  onSwitchToStudentView,
}: ParentDashboardProps) {
  return (
    <section className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-col gap-4 rounded-xl border border-blue-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Parent &amp; Guardian Summary View</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Family Decision Overview — {profile.studentName}
          </h2>
          <p className="text-xs text-slate-600">
            {activeState === 'TG' ? 'Telangana' : 'Andhra Pradesh'} · {profile.educationLevel} ·
            Interest-aligned pathways &amp; verified backup routes (no fabricated fees, ranks, or
            salary claims)
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchToStudentView}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
        >
          Return to Student Workspace
        </button>
      </div>

      {/* Visual Progress & Non-Psychometric Clarity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <p className="text-xs font-medium text-slate-500">8-Stage Roadmap Progress</p>
          <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {roadmapProgressPct}%
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-blue-700 transition-all duration-200"
              style={{ width: `${roadmapProgressPct}%` }}
            />
          </div>
          <p className="text-xs text-slate-600 tabular-nums">
            {completedMilestonesCount} of {totalMilestonesCount} milestones completed
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-2 lg:col-span-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <span>Guidance Transparency &amp; Missing Info Check</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">{NON_PSYCHOMETRIC_NOTICE}</p>
          {missingAdvisories.length > 0 && (
            <p className="text-xs font-medium text-amber-900">
              Note for parents: {missingAdvisories.length} optional input(s) (
              {missingAdvisories.map((m) => m.field.split(' ')[0]).join(', ')}) were skipped—please
              verify official eligibility &amp;{' '}
              {activeState === 'TG' ? 'Telangana ePASS (cgg.gov.in)' : 'Jnanabhumi (ap.gov.in)'}{' '}
              scholarship criteria directly on the official portal.
            </p>
          )}
        </div>
      </div>

      {/* Top 3 Pathways, Timelines & Backup Routes */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pathways.map((pathway, idx) => {
          const isPrimary = pathway.id === selectedPathwayId;
          return (
            <div
              key={pathway.id}
              className={`rounded-xl border bg-white p-5 space-y-4 ${
                isPrimary ? 'border-blue-700' : 'border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  Pathway 0{idx + 1} · {pathway.streamTag}
                </span>
                {isPrimary && (
                  <span className="font-semibold text-blue-700">Currently Prioritized</span>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900">{pathway.title}</h3>

              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-slate-800">Expected Academic Timeline</p>
                <p className="text-xs leading-relaxed text-slate-600">{pathway.typicalTimeline}</p>
              </div>

              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <p className="text-xs font-semibold text-slate-800">
                  Mandatory Entrance &amp; Subjects
                </p>
                <ul className="space-y-1 text-xs text-slate-600">
                  {pathway.mandatoryQualifications.map((q) => (
                    <li key={q}>· {q}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <GitBranch className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  <span>Backup / Lateral Route</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700">
                  {pathway.backupOptionSummary}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* State Support Hub Included Below Parent Summary */}
      <SupportHub activeState={activeState} />
    </section>
  );
}
