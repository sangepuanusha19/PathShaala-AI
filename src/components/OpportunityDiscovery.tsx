import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ReservationCategory, StateCode } from '../types/career';
import { generateOpportunities } from '../data/knowledgeBase';
import { VerificationBadge } from './VerificationBadge';

interface OpportunityDiscoveryProps {
  activeState: StateCode;
  userCategory: ReservationCategory;
}

export function OpportunityDiscovery({
  activeState,
  userCategory,
}: OpportunityDiscoveryProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const opportunities = generateOpportunities(activeState);

  const filtered = opportunities.filter(
    (opp) => categoryFilter === 'ALL' || opp.category === categoryFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Opportunity Discovery — Scholarships, Hackathons &amp; Research
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Showing verified portals for{' '}
            <strong className="font-semibold text-slate-900">
              {activeState === 'TG' ? 'Telangana (ePASS)' : 'Andhra Pradesh (Jnanabhumi)'}
            </strong>{' '}
            and eligible national student programs.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 self-start">
          {[
            { id: 'ALL', label: 'All' },
            { id: 'Scholarship & Fee Reimbursement', label: 'Scholarships' },
            { id: 'Hackathon & Innovation', label: 'Hackathons' },
            { id: 'Internship & Research', label: 'Research & Diploma' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {userCategory === 'Skipped / Not Provided' && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <strong className="font-semibold">Scholarship Category Not Provided:</strong> PathShaala
          AI never assumes caste, income, or scholarship amounts. Review exact eligibility rules on{' '}
          {activeState === 'TG' ? 'Telangana ePASS (cgg.gov.in)' : 'Jnanabhumi (ap.gov.in)'}.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((opp) => (
          <article
            key={opp.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {opp.category} · {opp.stateScope}
                </span>
                <VerificationBadge variant="verified" />
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                {opp.title}
              </h3>

              <p className="text-xs leading-relaxed text-slate-600">{opp.eligibilitySummary}</p>

              {opp.missingCategoryImpact && userCategory === 'Skipped / Not Provided' && (
                <p className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                  {opp.missingCategoryImpact}
                </p>
              )}
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div className="flex flex-col gap-1.5">
                <VerificationBadge variant="check-portal" />
                <p className="text-xs text-slate-600">{opp.deadlineNote}</p>
              </div>

              <a
                href={opp.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
              >
                <span>Open {opp.portalName}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
