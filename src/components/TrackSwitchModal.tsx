import { AlertTriangle, X } from 'lucide-react';
import { CareerPathway } from '../types/career';

interface TrackSwitchModalProps {
  pendingPathway: CareerPathway | null;
  currentPathway: CareerPathway;
  onConfirm: () => void;
  onCancel: () => void;
}

export function TrackSwitchModal({
  pendingPathway,
  currentPathway,
  onConfirm,
  onCancel,
}: TrackSwitchModalProps) {
  if (!pendingPathway) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="switch-track-title"
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" aria-hidden="true" />
            <h3 id="switch-track-title" className="font-display text-lg font-bold text-slate-900">
              Confirm Career Track Switch
            </h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
            aria-label="Cancel track switch"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs leading-relaxed text-slate-600">
          <p>
            You are switching your primary track from{' '}
            <strong className="font-semibold text-slate-900">{currentPathway.title}</strong> to{' '}
            <strong className="font-semibold text-blue-700">{pendingPathway.title}</strong>.
          </p>
          <p>
            This will regenerate your 8-stage roadmap guidance, 7-day learning plan, and AI Career
            Agent weekly checklist to match{' '}
            <strong className="font-semibold text-slate-900">{pendingPathway.streamTag}</strong>{' '}
            qualifications.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Keep Current Track
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            Confirm Switch
          </button>
        </div>
      </div>
    </div>
  );
}
