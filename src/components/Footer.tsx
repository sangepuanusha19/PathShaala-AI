import { VerificationBadge } from './VerificationBadge';

interface FooterProps {
  onRunDemo: () => void;
  onOpenSupport: () => void;
}

export function Footer({ onRunDemo, onOpenSupport }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xl space-y-2">
            <p className="font-display text-base font-bold text-slate-900">PathShaala AI</p>
            <p className="text-xs leading-relaxed text-slate-600">
              Career Operating System for students and families across Telangana &amp; Andhra
              Pradesh. Built with strict zero-fabrication rules: official portal URLs carry{' '}
              <span className="font-mono text-emerald-800">[VERIFIED_SOURCE]</span>, while live
              cycle dates and cutoffs must always be checked directly on official portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
            <VerificationBadge variant="check-portal" compact />
            <button
              type="button"
              onClick={onRunDemo}
              className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
            >
              Load Class 10 Demo
            </button>
            <button
              type="button"
              onClick={onOpenSupport}
              className="hover:text-slate-950 hover:underline underline-offset-4 cursor-pointer"
            >
              TG &amp; AP Official Portals
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Interest- and goal-aligned guidance only · Not a psychometric test · No street addresses
            collected
          </p>
          <p>© {new Date().getFullYear()} PathShaala AI · Telangana &amp; Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}
