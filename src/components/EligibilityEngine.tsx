import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { StateCode } from '../types/career';
import { VERIFIED_ELIGIBILITY_RULES, ZERO_FABRICATION_NOTICE } from '../data/knowledgeBase';
import { VerificationBadge } from './VerificationBadge';

interface EligibilityEngineProps {
  activeState: StateCode;
}

export function EligibilityEngine({ activeState }: EligibilityEngineProps) {
  const [scopeFilter, setScopeFilter] = useState<'ALL' | 'TG' | 'AP' | 'NATIONAL'>('ALL');

  const filteredRules = VERIFIED_ELIGIBILITY_RULES.filter((rule) => {
    if (scopeFilter === 'ALL') return true;
    if (scopeFilter === 'TG') return rule.scope === 'Telangana';
    if (scopeFilter === 'AP') return rule.scope === 'Andhra Pradesh';
    return rule.scope === 'National';
  });

  // Sort so activeState rules appear first alongside National
  const sortedRules = [...filteredRules].sort((a, b) => {
    const priority = (scope: string) => {
      if (activeState === 'TG' && scope === 'Telangana') return 0;
      if (activeState === 'AP' && scope === 'Andhra Pradesh') return 0;
      if (scope === 'National') return 1;
      return 2;
    };
    return priority(a.scope) - priority(b.scope);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Education Eligibility Engine
            </h2>
            <VerificationBadge variant="verified" />
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Side-by-side comparison of National (NTA) vs. Telangana &amp; Andhra Pradesh official
            entrance subject rules.
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1 self-start"
          role="group"
          aria-label="Filter eligibility rules"
        >
          {[
            { id: 'ALL', label: 'All Rules' },
            { id: 'TG', label: 'Telangana' },
            { id: 'AP', label: 'Andhra Pradesh' },
            { id: 'NATIONAL', label: 'National (NTA)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScopeFilter(tab.id as 'ALL' | 'TG' | 'AP' | 'NATIONAL')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scopeFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Zero Fabrication Notice */}
      <div className="flex flex-col gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-amber-950">{ZERO_FABRICATION_NOTICE}</p>
        <VerificationBadge variant="check-portal" />
      </div>

      {/* Side-by-Side Comparison Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="px-4 py-3.5">Exam &amp; Scope</th>
                <th className="px-4 py-3.5">Conducting Body</th>
                <th className="px-4 py-3.5">Mandatory Subjects &amp; Qualification</th>
                <th className="px-4 py-3.5">Courses / Bridge Route</th>
                <th className="px-4 py-3.5">Official Portal &amp; Cycle Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs leading-relaxed text-slate-700">
              {sortedRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-slate-50/70 transition-colors align-top">
                  <td className="px-4 py-4">
                    <p className="font-display text-sm font-bold text-slate-900">{rule.examName}</p>
                    <p className="mt-1 text-slate-500">{rule.scope}</p>
                  </td>
                  <td className="px-4 py-4 font-medium text-slate-800">{rule.conductingBody}</td>
                  <td className="px-4 py-4 max-w-xs space-y-1.5">
                    <p className="font-semibold text-slate-900">{rule.minimumQualification}</p>
                    <p>{rule.mandatorySubjects}</p>
                  </td>
                  <td className="px-4 py-4 max-w-xs space-y-1.5">
                    <p>{rule.targetCourses}</p>
                    {rule.lateralOrBridgeNote && (
                      <p className="text-slate-500">{rule.lateralOrBridgeNote}</p>
                    )}
                  </td>
                  <td className="px-4 py-4 space-y-2.5">
                    <div className="flex flex-col items-start gap-1.5">
                      <VerificationBadge variant="verified" />
                      <a
                        href={rule.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
                      >
                        <span>{rule.portalName}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                    <div className="pt-1">
                      <VerificationBadge variant="check-portal" compact />
                      <p className="mt-1 text-[11px] text-slate-600">{rule.cycleVerificationNote}</p>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
