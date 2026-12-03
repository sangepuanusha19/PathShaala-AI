import { CheckSquare, Lock, RefreshCw, Sparkles, Square } from 'lucide-react';
import { AgentTask, CareerPathway } from '../types/career';

interface CareerAgentProps {
  activePathway: CareerPathway;
  allPathways: CareerPathway[];
  tasks: AgentTask[];
  completedTaskIds: string[];
  agentConsent: boolean;
  onToggleAgentConsent: (enabled: boolean) => void;
  onToggleTask: (taskId: string) => void;
  onRequestTrackSwitch: (pathway: CareerPathway) => void;
}

export function CareerAgent({
  activePathway,
  allPathways,
  tasks,
  completedTaskIds,
  agentConsent,
  onToggleAgentConsent,
  onToggleTask,
  onRequestTrackSwitch,
}: CareerAgentProps) {
  const week1Tasks = tasks.filter((t) => t.week === 1);
  const week2Tasks = tasks.filter((t) => t.week === 2);
  const week1Complete =
    week1Tasks.length > 0 && week1Tasks.every((t) => completedTaskIds.includes(t.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            AI Career Agent — Weekly Execution Tracker
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Active Track: <strong className="font-semibold text-slate-900">{activePathway.title}</strong>.
            Check off all Week-1 actions to dynamically unlock your Week-2 execution plan.
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer self-start">
          <input
            type="checkbox"
            checked={agentConsent}
            onChange={(e) => onToggleAgentConsent(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
          />
          <span>Enable Weekly Agent Tracking</span>
        </label>
      </div>

      {!agentConsent ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <Lock className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <h3 className="font-display text-lg font-bold text-slate-900">
            Weekly Agent Tracker Is Paused (Consent Required)
          </h3>
          <p className="mx-auto max-w-lg text-xs leading-relaxed text-slate-600">
            PathShaala AI only tracks weekly execution checklists when you explicitly opt in. Enable
            tracking above to unlock Week-1 tasks and dynamic Week-2 progression.
          </p>
          <button
            type="button"
            onClick={() => onToggleAgentConsent(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            <span>Activate Weekly Tracker</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Week 1 & Week 2 Dynamic Progression */}
          <div className="space-y-5 lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Week 1 — Foundation &amp; Subject Verification
                  </h3>
                  <p className="text-xs text-slate-500">
                    Complete all {week1Tasks.length} tasks to trigger Week 2 actions
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {week1Tasks.filter((t) => completedTaskIds.includes(t.id)).length} /{' '}
                  {week1Tasks.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {week1Tasks.map((task) => {
                  const done = completedTaskIds.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => onToggleTask(task.id)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        done
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      {done ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                      )}
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{task.actionType}</span>
                        </div>
                        <p
                          className={`mt-0.5 text-sm font-semibold ${
                            done ? 'text-emerald-950 line-through' : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {task.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Week 2 Dynamic Section */}
            <div
              className={`rounded-xl border p-5 space-y-4 ${
                week1Complete
                  ? 'border-blue-200 bg-white'
                  : 'border-slate-200 bg-slate-50/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className={`h-4 w-4 ${week1Complete ? 'text-blue-700' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Week 2 — Dynamic Next Actions
                    </h3>
                    <p className="text-xs text-slate-500">
                      {week1Complete
                        ? 'Unlocked automatically after Week-1 completion'
                        : 'Locked until all Week-1 tasks are checked off'}
                    </p>
                  </div>
                </div>
                {week1Complete && (
                  <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    {week2Tasks.filter((t) => completedTaskIds.includes(t.id)).length} /{' '}
                    {week2Tasks.length}
                  </span>
                )}
              </div>

              {!week1Complete ? (
                <p className="text-xs leading-relaxed text-slate-600">
                  Check off the 3 Week-1 tasks above to generate your tailored Week-2 build,
                  NPTEL/SWAYAM enrollment, and portal verification actions.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {week2Tasks.map((task) => {
                    const done = completedTaskIds.includes(task.id);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                          done
                            ? 'border-emerald-200 bg-emerald-50/50'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 text-slate-400 shrink-0" />
                        )}
                        <div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>{task.actionType}</span>
                          </div>
                          <p
                            className={`mt-0.5 text-sm font-semibold ${
                              done ? 'text-emerald-950 line-through' : 'text-slate-900'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {task.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Track Switching Guardrail */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 lg:col-span-4 self-start">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <RefreshCw className="h-4 w-4 text-slate-700" aria-hidden="true" />
              <h3 className="font-display text-base font-bold text-slate-900">
                Switch Career Track
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Switching tracks updates your 8-stage roadmap, 7-day learning plan, and weekly agent
              actions. A confirmation modal protects your current progress.
            </p>
            <div className="space-y-2">
              {allPathways.map((p) => {
                const current = p.id === activePathway.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={current}
                    onClick={() => onRequestTrackSwitch(p)}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      current
                        ? 'border-blue-700 bg-blue-50 font-semibold text-blue-950 cursor-default'
                        : 'border-slate-200 bg-white font-medium text-slate-800 hover:bg-slate-50 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span>{p.title}</span>
                      {current && <span className="text-[11px] text-blue-700">Active</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
