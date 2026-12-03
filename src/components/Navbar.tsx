import { useState } from 'react';
import { Menu, Play, Users, X } from 'lucide-react';
import { DashboardTab, StateCode } from '../types/career';

interface NavbarProps {
  activeState: StateCode;
  onStateChange: (state: StateCode) => void;
  parentView: boolean;
  onToggleParentView: () => void;
  onRunDemo: () => void;
  onNavigateTab: (tab: DashboardTab) => void;
  onOpenOnboarding: () => void;
}

export function Navbar({
  activeState,
  onStateChange,
  parentView,
  onToggleParentView,
  onRunDemo,
  onNavigateTab,
  onOpenOnboarding,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; action: () => void }[] = [
    { label: 'Discovery', action: () => onNavigateTab('discovery') },
    { label: 'Eligibility', action: () => onNavigateTab('eligibility') },
    { label: 'Roadmap', action: () => onNavigateTab('roadmap') },
    { label: 'TG/AP Portals', action: () => onNavigateTab('support') },
    { label: 'Profile', action: onOpenOnboarding },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-16">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          PathShaala AI
        </a>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="py-1 text-slate-600 hover:text-slate-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            role="group"
            aria-label="Select State"
          >
            <button
              type="button"
              onClick={() => onStateChange('TG')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeState === 'TG'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Telangana
            </button>
            <button
              type="button"
              onClick={() => onStateChange('AP')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeState === 'AP'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Andhra Pradesh
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleParentView}
            aria-pressed={parentView}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              parentView
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{parentView ? 'Parent View: On' : 'Parent View'}</span>
          </button>

          <button
            type="button"
            onClick={onRunDemo}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Run Class 10 Demo</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5">
              <button
                type="button"
                onClick={() => onStateChange('TG')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  activeState === 'TG' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Telangana
              </button>
              <button
                type="button"
                onClick={() => onStateChange('AP')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                  activeState === 'AP' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Andhra Pradesh
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onToggleParentView();
                setMobileMenuOpen(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                parentView
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{parentView ? 'Parent View: On' : 'Parent View'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="rounded-lg border border-slate-200 px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onRunDemo();
              setMobileMenuOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>Run Demo: Class 10 Student (Telangana – MPC vs. BiPC)</span>
          </button>
        </div>
      )}
    </header>
  );
}
