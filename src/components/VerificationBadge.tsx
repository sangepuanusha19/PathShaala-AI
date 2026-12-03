import { AlertTriangle, ShieldCheck } from 'lucide-react';

interface VerificationBadgeProps {
  variant: 'verified' | 'check-portal';
  compact?: boolean;
}

export function VerificationBadge({ variant, compact = false }: VerificationBadgeProps) {
  if (variant === 'verified') {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-800 whitespace-nowrap shrink-0"
        title="Rule or official portal URL verified from PathShaala AI Knowledge Base"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
        <span>[VERIFIED_SOURCE]</span>
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-900 whitespace-nowrap shrink-0"
      title="Live dates, cutoffs, and cycle-specific announcements must be checked on the official portal"
    >
      <AlertTriangle className="h-3.5 w-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <span>
        {compact
          ? '[OFFICIAL_VERIFICATION_REQUIRED]'
          : '[OFFICIAL_VERIFICATION_REQUIRED — Check Official Portal]'}
      </span>
    </span>
  );
}
