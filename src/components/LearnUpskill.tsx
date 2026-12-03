import { BookOpenCheck, CheckSquare, ExternalLink, Square } from 'lucide-react';
import { CareerPathway, LearningDayPlan, StudentProfile } from '../types/career';
import { VERIFIED_LEARNING_PLATFORMS } from '../data/knowledgeBase';

interface LearnUpskillProps {
  profile: StudentProfile;
  pathway: CareerPathway;
  sevenDayPlan: LearningDayPlan[];
  completedTasks: string[];
  onToggleTask: (taskId: string) => void;
}

export function LearnUpskill({
  profile,
  pathway,
  sevenDayPlan,
  completedTasks,
  onToggleTask,
}: LearnUpskillProps) {
  const skillGaps = [
    {
      gap:
        profile.educationLevel === 'Class 10 (SSC)'
          ? 'Stream Clarity Between MPC (Maths/Physics) & BiPC (Biology/Life Sciences)'
          : `Core Prerequisite Readiness for ${pathway.streamTag}`,
      reason: profile.marksSkipped
        ? 'Subject marks were skipped, so diagnostic mini-tasks help validate comfort levels safely.'
        : 'Bridging school-level theory with competitive entrance analytical speed.',
      action: 'Complete Days 1–4 of the 7-day diagnostic sprint below.',
    },
    {
      gap: 'Computational & Quantitative Literacy',
      reason:
        'Modern engineering, biotechnology, and clinical diagnostics all require interpreting graphs, data tables, and basic logic.',
      action: 'Practice 1 free Python / data module on NPTEL or Khan Academy.',
    },
    {
      gap: 'Official Exam & Syllabus Navigation',
      reason:
        'Students often lose time on unverified coaching blogs instead of official state/NTA syllabi.',
      action: 'Cross-check TGBIE/BIEAP and NTA syllabus documents directly.',
    },
  ];

  const completedCount = sevenDayPlan.filter((d) => completedTasks.includes(d.miniTaskId)).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Learn &amp; Upskill — 7-Day Action Plan
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Skill gap diagnosis, verified free learning platforms, and daily mini-tasks for{' '}
            <strong className="font-semibold text-slate-900">{pathway.title}</strong>.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 font-mono tabular-nums">
          Mini-Tasks Completed: {completedCount} / {sevenDayPlan.length}
        </div>
      </div>

      {/* Identified Skill Gaps */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {skillGaps.map((item, idx) => (
          <div key={item.gap} className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
            <p className="font-mono text-xs font-semibold text-blue-700">0{idx + 1}. Skill Focus</p>
            <h3 className="font-display text-base font-bold text-slate-900">{item.gap}</h3>
            <p className="text-xs leading-relaxed text-slate-600">{item.reason}</p>
            <p className="border-t border-slate-100 pt-2 text-xs font-medium text-slate-800">
              Next Step: {item.action}
            </p>
          </div>
        ))}
      </div>

      {/* Verified Free Learning Platforms */}
      <div className="space-y-3">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Verified Free Learning Platforms
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_LEARNING_PLATFORMS.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-slate-900 group-hover:text-blue-700">
                    {platform.name}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700 shrink-0" />
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {platform.provider} · {platform.cost}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{platform.focus}</p>
              </div>
              <p className="mt-3 text-xs font-semibold text-blue-700">Open Resource</p>
            </a>
          ))}
        </div>
      </div>

      {/* 7-Day Interactive Learning Plan */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-slate-900">
              7-Day Practical Exploration Schedule
            </h3>
          </div>
          <span className="text-xs text-slate-500">Click any task to mark complete</span>
        </div>

        <div className="divide-y divide-slate-200">
          {sevenDayPlan.map((dayItem) => {
            const done = completedTasks.includes(dayItem.miniTaskId);
            return (
              <div
                key={dayItem.day}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{dayItem.theme}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dayItem.resourcePlatform}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{dayItem.focusArea}</p>
                  <p className="text-xs text-slate-600">Mini-Task: {dayItem.miniTaskLabel}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleTask(dayItem.miniTaskId)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center ${
                    done
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {done ? (
                    <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                  <span>{done ? 'Task Completed' : 'Mark Done'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
