import { useState } from 'react';
import { Check, CheckSquare, Square } from 'lucide-react';
import { CareerPathway, RoadmapStage, StateCode } from '../types/career';

interface CareerRoadmapProps {
  stages: RoadmapStage[];
  pathway: CareerPathway;
  activeState: StateCode;
  completedMilestones: string[];
  onToggleMilestone: (milestoneId: string) => void;
}

export function CareerRoadmap({
  stages,
  pathway,
  activeState,
  completedMilestones,
  onToggleMilestone,
}: CareerRoadmapProps) {
  const [activeStageNumber, setActiveStageNumber] = useState<number>(1);

  const totalMilestones = stages.reduce((acc, st) => acc + st.milestones.length, 0);
  const doneCount = stages.reduce(
    (acc, st) =>
      acc + st.milestones.filter((m) => completedMilestones.includes(m.id)).length,
    0
  );
  const pct = totalMilestones > 0 ? Math.round((doneCount / totalMilestones) * 100) : 0;

  const activeStage = stages.find((s) => s.stageNumber === activeStageNumber) ?? stages[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Personalized 8-Stage Career Roadmap
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Active Track: <strong className="font-semibold text-slate-900">{pathway.title}</strong> ·{' '}
            {activeState === 'TG' ? 'Telangana' : 'Andhra Pradesh'}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-right">
          <p className="text-xs text-slate-500">Overall Completion</p>
          <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
            {pct}% ({doneCount} / {totalMilestones} milestones)
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-blue-700 transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* 8-Stage Interactive Pipeline */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
        {stages.map((stage) => {
          const stageDone = stage.milestones.every((m) => completedMilestones.includes(m.id));
          const stagePartial =
            !stageDone && stage.milestones.some((m) => completedMilestones.includes(m.id));
          const isActive = stage.stageNumber === activeStageNumber;

          return (
            <button
              key={stage.stageKey}
              type="button"
              onClick={() => setActiveStageNumber(stage.stageNumber)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-blue-700 bg-blue-50/70'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-semibold text-slate-500 tabular-nums">
                  0{stage.stageNumber}
                </span>
                {stageDone ? (
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                ) : stagePartial ? (
                  <span className="font-mono text-[10px] font-semibold text-blue-700">1/2</span>
                ) : null}
              </div>
              <p className="mt-2 font-display text-xs font-bold text-slate-900 leading-snug">
                {stage.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail & Checkboxes */}
      {activeStage && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-700">
                Stage {activeStage.stageNumber} of 8
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                {activeStage.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">{activeStage.description}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700 max-w-sm">
              <span className="font-semibold text-slate-900">State Guidance:</span>{' '}
              {activeStage.stateGuidance}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-slate-700">
              Actionable Milestones (Click to Check Off)
            </p>
            {activeStage.milestones.map((milestone) => {
              const checked = completedMilestones.includes(milestone.id);
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => onToggleMilestone(milestone.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'text-emerald-950 line-through' : 'text-slate-900'
                      }`}
                    >
                      {milestone.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {milestone.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
