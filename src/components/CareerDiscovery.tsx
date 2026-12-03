import { AlertCircle, ArrowUpRight, CheckCircle2, Compass, GitBranch } from 'lucide-react';
import {
  CareerPathway,
  MissingDataAdvisory,
  StateCode,
  StudentProfile,
} from '../types/career';
import { NON_PSYCHOMETRIC_NOTICE } from '../data/knowledgeBase';
import { VerificationBadge } from './VerificationBadge';

interface CareerDiscoveryProps {
  profile: StudentProfile;
  activeState: StateCode;
  pathways: CareerPathway[];
  selectedPathwayId: string;
  missingAdvisories: MissingDataAdvisory[];
  onRequestTrackSwitch: (pathway: CareerPathway) => void;
  onOpenOnboarding: () => void;
}

export function CareerDiscovery({
  profile,
  activeState,
  pathways,
  selectedPathwayId,
  missingAdvisories,
  onRequestTrackSwitch,
  onOpenOnboarding,
}: CareerDiscoveryProps) {
  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            AI Career Discovery — Top 3 Pathways
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {activeState === 'TG' ? 'Telangana' : 'Andhra Pradesh'} · {profile.educationLevel} ·
            Interests: {profile.interests.length > 0 ? profile.interests.join(', ') : 'General STEM'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenOnboarding}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
        >
          <span>Edit Interests &amp; Marks</span>
        </button>
      </div>

      {/* Non-Psychometric Disclaimer */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
        <span className="font-semibold text-slate-900">Non-Psychometric Notice:</span>{' '}
        {NON_PSYCHOMETRIC_NOTICE}
      </div>

      {/* Missing Data Advisories */}
      {missingAdvisories.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-950">
              <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>Skipped / Missing Profile Inputs Detected</span>
            </div>
            <VerificationBadge variant="check-portal" compact />
          </div>
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
            {missingAdvisories.map((item) => (
              <div
                key={item.field}
                className="rounded-lg border border-amber-200/80 bg-white p-3 text-xs"
              >
                <p className="font-semibold text-slate-900">{item.field}</p>
                <p className="mt-1 leading-relaxed text-slate-600">{item.impact}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top 3 Pathways Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {pathways.map((pathway, idx) => {
          const isSelected = pathway.id === selectedPathwayId;
          return (
            <article
              key={pathway.id}
              className={`flex flex-col justify-between rounded-xl border bg-white p-5 transition-colors ${
                isSelected ? 'border-blue-700 ring-1 ring-blue-700/20' : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Option 0{idx + 1} · {pathway.streamTag}
                  </span>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 font-semibold text-blue-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Active Track
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                    {pathway.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pathway.summary}</p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-800">Interest-Match Reasoning</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {pathway.interestMatchReasoning}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-800">Mandatory Qualifications</p>
                    <VerificationBadge variant="verified" />
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                    {pathway.mandatoryQualifications.map((qual) => (
                      <li key={qual} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-slate-400 shrink-0" />
                        <span>{qual}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-800">
                    Verified Entrance &amp; Portal Links
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {pathway.entranceExams.map((exam) => (
                      <a
                        key={exam.name}
                        href={exam.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:border-blue-300 hover:bg-blue-50"
                      >
                        <span>{exam.name}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <GitBranch className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                    <span>Alternative &amp; Backup Routes</span>
                  </div>
                  <ul className="mt-1.5 space-y-1.5 text-xs leading-relaxed text-slate-600">
                    {pathway.alternativeRoutes.map((route) => (
                      <li key={route}>{route}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => onRequestTrackSwitch(pathway)}
                  disabled={isSelected}
                  className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-slate-100 text-slate-500 cursor-default'
                      : 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{isSelected ? 'Selected as Primary Track' : 'Switch to This Track'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
