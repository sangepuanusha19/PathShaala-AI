import { useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  SkipForward,
  Trash2,
  X,
} from 'lucide-react';
import {
  BudgetPreference,
  EducationLevel,
  ReservationCategory,
  StateCode,
  StudentProfile,
} from '../types/career';
import { computeMissingDataAdvisories } from '../data/knowledgeBase';

interface OnboardingWizardProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  storageConsent: boolean;
  onToggleStorageConsent: (consent: boolean) => void;
  onSaveProfile: (updated: StudentProfile) => void;
  onDeleteProfileData: () => void;
}

const EDUCATION_LEVELS: EducationLevel[] = [
  'Class 10 (SSC)',
  'Intermediate (10+2)',
  'Polytechnic Diploma',
  'Undergraduate (UG)',
  'Final Year / Job-Ready',
];

const INTEREST_OPTIONS = [
  'Mathematics',
  'Physics',
  'Biology',
  'Chemistry',
  'Coding & Software',
  'Healthcare Tech',
  'Agriculture & Life Sciences',
  'Electronics & Hardware',
];

const BUDGET_OPTIONS: BudgetPreference[] = [
  'Skipped / Prefer Not to Say',
  'Government & Fee Reimbursement Focus',
  'Moderate (State Counselling Seats)',
  'Flexible (All Options)',
];

const CATEGORY_OPTIONS: ReservationCategory[] = [
  'Skipped / Not Provided',
  'SC / ST',
  'BC / EBC / Minority / Disabled',
  'Open / General',
];

export function OnboardingWizard({
  isOpen,
  onClose,
  profile,
  storageConsent,
  onToggleStorageConsent,
  onSaveProfile,
  onDeleteProfileData,
}: OnboardingWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [draft, setDraft] = useState<StudentProfile>(profile);
  const [customGoalInput, setCustomGoalInput] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!isOpen) return null;

  const updateDraft = (patch: Partial<StudentProfile>) => {
    setDraft((prev) => ({
      ...prev,
      ...patch,
      isDemoProfile: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    }));
  };

  const toggleInterest = (interest: string) => {
    const exists = draft.interests.includes(interest);
    const next = exists
      ? draft.interests.filter((i) => i !== interest)
      : [...draft.interests, interest];
    updateDraft({ interests: next });
  };

  const addCustomGoal = () => {
    const trimmed = customGoalInput.trim();
    if (!trimmed) return;
    if (!draft.goals.includes(trimmed)) {
      updateDraft({ goals: [...draft.goals, trimmed] });
    }
    setCustomGoalInput('');
  };

  const handleSkipOptionalFields = () => {
    const skippedProfile: StudentProfile = {
      ...draft,
      marksSkipped: true,
      marks: { maths: '', physics: '', chemistry: '', biology: '', english: '' },
      budget: 'Skipped / Prefer Not to Say',
      category: 'Skipped / Not Provided',
      collegePreference: 'State Counselling & Public Universities (General)',
      isDemoProfile: false,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setDraft(skippedProfile);
    onSaveProfile(skippedProfile);
    onClose();
  };

  const handleSaveAndApply = () => {
    onSaveProfile(draft);
    onClose();
  };

  const missingAdvisories = computeMissingDataAdvisories(draft);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="onboarding-title" className="font-display text-lg font-bold text-slate-900">
              Smart Student Onboarding
            </h2>
            <p className="text-xs text-slate-500">
              Step {step} of 4 · Telangana &amp; Andhra Pradesh Career Profile · No Street Address Required
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close onboarding modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 text-xs font-medium">
          {[
            { num: 1, label: '1. Stage & State' },
            { num: 2, label: '2. Marks (Optional)' },
            { num: 3, label: '3. Interests & Goals' },
            { num: 4, label: '4. Preferences & Privacy' },
          ].map((item) => (
            <button
              key={item.num}
              type="button"
              onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
              className={`border-b-2 px-3 py-2.5 text-center transition-colors cursor-pointer truncate ${
                step === item.num
                  ? 'border-blue-700 bg-white font-semibold text-blue-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="student-name" className="block text-sm font-semibold text-slate-800">
                  Student First Name or Label (Optional)
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={draft.studentName}
                  onChange={(e) => updateDraft({ studentName: e.target.value })}
                  placeholder="e.g., Ananya (Class 10)"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-800">State Rulebook</span>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {(['TG', 'AP'] as StateCode[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateDraft({ state: st })}
                      className={`rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                        draft.state === st
                          ? 'border-blue-700 bg-blue-50/70 text-blue-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-sm font-semibold">
                        {st === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500">
                        {st === 'TG'
                          ? 'TG EAPCET · TG POLYCET · TGBIE · ePASS'
                          : 'AP EAPCET · AP POLYCET · BIEAP · Jnanabhumi'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-slate-800">
                  Current Education Level
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {EDUCATION_LEVELS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateDraft({ educationLevel: lvl })}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        draft.educationLevel === lvl
                          ? 'border-blue-700 bg-blue-50/70 text-blue-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{lvl}</span>
                      {draft.educationLevel === lvl && (
                        <Check className="h-4 w-4 text-blue-700 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Subject Marks (Skippable)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    If you skip marks, PathShaala AI never invents scores or predicts ranks—it simply
                    notes that qualifying minima must be checked on official portals.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={draft.marksSkipped}
                    onChange={(e) => updateDraft({ marksSkipped: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>Skip Marks</span>
                </label>
              </div>

              {!draft.marksSkipped && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {(
                    [
                      ['maths', 'Mathematics (%)'],
                      ['physics', 'Physics (%)'],
                      ['chemistry', 'Chemistry (%)'],
                      ['biology', 'Biology (%)'],
                      ['english', 'English (%)'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label
                        htmlFor={`mark-${key}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        {label}
                      </label>
                      <input
                        id={`mark-${key}`}
                        type="number"
                        min={0}
                        max={100}
                        placeholder="Optional"
                        value={draft.marks[key]}
                        onChange={(e) =>
                          updateDraft({
                            marks: { ...draft.marks, [key]: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <span className="block text-sm font-semibold text-slate-800">
                  Subjects &amp; Areas You Enjoy
                </span>
                <p className="mt-0.5 text-xs text-slate-500">
                  Select multiple areas to compare interdisciplinary bridges like Biomedical Engineering.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((interest) => {
                    const active = draft.interests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="goal-input" className="block text-sm font-semibold text-slate-800">
                  Career &amp; Academic Goals
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    id="goal-input"
                    type="text"
                    value={customGoalInput}
                    onChange={(e) => setCustomGoalInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomGoal();
                      }
                    }}
                    placeholder="Add a goal (e.g., Prepare for JEE Main & TG EAPCET)"
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={addCustomGoal}
                    className="rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-200 cursor-pointer"
                  >
                    Add Goal
                  </button>
                </div>

                <ul className="mt-3 space-y-2">
                  {draft.goals.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800"
                    >
                      <span>{goal}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft({ goals: draft.goals.filter((g) => g !== goal) })
                        }
                        className="text-slate-500 hover:text-red-700 cursor-pointer"
                        aria-label={`Remove goal: ${goal}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="budget-select" className="block text-xs font-semibold text-slate-800">
                    Budget &amp; Fee Support Preference (Optional)
                  </label>
                  <select
                    id="budget-select"
                    value={draft.budget}
                    onChange={(e) => updateDraft({ budget: e.target.value as BudgetPreference })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="category-select" className="block text-xs font-semibold text-slate-800">
                    Scholarship Category (Optional)
                  </label>
                  <select
                    id="category-select"
                    value={draft.category}
                    onChange={(e) =>
                      updateDraft({ category: e.target.value as ReservationCategory })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="college-pref" className="block text-xs font-semibold text-slate-800">
                  College &amp; Learning Preference (No Street Address)
                </label>
                <input
                  id="college-pref"
                  type="text"
                  value={draft.collegePreference}
                  onChange={(e) => updateDraft({ collegePreference: e.target.value })}
                  placeholder="e.g., State University / Government Polytechnic / Counselling Seats"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
              </div>

              {missingAdvisories.length > 0 && (
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                    <span>Missing Optional Data Handling ({missingAdvisories.length} skipped)</span>
                  </div>
                  <p className="mt-1 text-amber-900">
                    Skipped fields are never guessed. PathShaala AI will clearly display what is
                    missing inside Career Discovery and Scholarship tabs.
                  </p>
                </div>
              )}

              {/* Consent-Gated Persistence */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Lock className="mt-0.5 h-4 w-4 text-slate-700 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Consent-Gated Browser Storage
                      </p>
                      <p className="text-xs text-slate-600">
                        Save your profile, roadmap checkboxes, and Week-2 AI Agent progress locally on
                        this device. Nothing is sent to external servers.
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    aria-label="Allow saving profile in local browser storage"
                    checked={storageConsent}
                    onChange={(e) => onToggleStorageConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600 cursor-pointer"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
                  {!confirmDelete ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-800 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete My Profile Data</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-red-800">
                        Erase local profile &amp; progress?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProfileData();
                          setConfirmDelete(false);
                          onClose();
                        }}
                        className="rounded bg-red-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSkipOptionalFields}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Skip Optional Fields</span>
            </button>

            <button
              type="button"
              onClick={onDeleteProfileData}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete My Profile Data</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <span>Next Step</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSaveAndApply}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Apply Profile &amp; Synthesize</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
