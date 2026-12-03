import { useState } from 'react';
import { Check, CheckSquare, Copy, FolderGit2, Square } from 'lucide-react';
import { PORTFOLIO_CHECKLIST, SHOWCASE_PROJECTS } from '../data/knowledgeBase';

interface BuildShowcaseProps {
  completedChecklist: string[];
  onToggleChecklistItem: (item: string) => void;
}

export function BuildShowcase({
  completedChecklist,
  onToggleChecklistItem,
}: BuildShowcaseProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(SHOWCASE_PROJECTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedProject =
    SHOWCASE_PROJECTS.find((p) => p.id === selectedProjectId) ?? SHOWCASE_PROJECTS[0];

  const handleCopyReadme = async (id: string, template: string) => {
    try {
      await navigator.clipboard.writeText(template);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Build &amp; Showcase — Projects &amp; GitHub README Generator
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Beginner-to-advanced portfolio builds with step-by-step guides and a one-click copyable
          GitHub <code className="font-mono text-xs text-slate-800">README.md</code> template.
        </p>
      </div>

      {/* Tier Selector */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {SHOWCASE_PROJECTS.map((project) => {
          const active = project.id === selectedProject.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProjectId(project.id)}
              className={`rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                active
                  ? 'border-blue-700 bg-blue-50/60'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  {project.tier} · {project.pathwayMatch}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                {project.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{project.overview}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Project Guide + README + Checklist */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">
                {selectedProject.tier} Build Guide
              </p>
              <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
                {selectedProject.title}
              </h3>
            </div>
            <span className="text-xs text-slate-500">
              {selectedProject.skillsPracticed.join(' · ')}
            </span>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-800">Step-by-Step Build Guide</h4>
            <ol className="space-y-2 text-sm text-slate-700">
              {selectedProject.buildSteps.map((stepText, idx) => (
                <li key={stepText} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded bg-slate-100 font-mono text-xs font-semibold text-slate-700 shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs leading-relaxed text-slate-700">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Copyable README */}
          <div className="border-t border-slate-200 pt-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <FolderGit2 className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>GitHub README.md Template</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopyReadme(selectedProject.id, selectedProject.readmeTemplate)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                {copiedId === selectedProject.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied README.md</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy README.md</span>
                  </>
                )}
              </button>
            </div>
            <pre className="max-h-60 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>{selectedProject.readmeTemplate}</code>
            </pre>
          </div>
        </div>

        {/* Portfolio Readiness Checklist */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              Portfolio Quality Checklist
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Complete these checks before sharing any project link with colleges or mentors.
            </p>
          </div>

          <div className="space-y-2.5">
            {PORTFOLIO_CHECKLIST.map((item) => {
              const checked = completedChecklist.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onToggleChecklistItem(item)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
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
                  <span
                    className={`text-xs leading-relaxed ${
                      checked ? 'text-emerald-950 line-through' : 'text-slate-700'
                    }`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
