import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  Compass,
  FolderGit2,
  GitMerge,
  Globe,
  Scale,
  Sparkles,
} from 'lucide-react';
import {
  DEMO_CLASS_10_TG_PROFILE,
  computeMissingDataAdvisories,
  generateAgentTasks,
  generatePathways,
  generateRoadmapStages,
  generateSevenDayPlan,
} from './data/knowledgeBase';
import {
  CareerPathway,
  DashboardTab,
  StateCode,
  StudentProfile,
} from './types/career';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OnboardingWizard } from './components/OnboardingWizard';
import { CareerDiscovery } from './components/CareerDiscovery';
import { EligibilityEngine } from './components/EligibilityEngine';
import { CareerRoadmap } from './components/CareerRoadmap';
import { LearnUpskill } from './components/LearnUpskill';
import { BuildShowcase } from './components/BuildShowcase';
import { OpportunityDiscovery } from './components/OpportunityDiscovery';
import { CareerAgent } from './components/CareerAgent';
import { ParentDashboard, SupportHub } from './components/SupportHubAndParent';
import { TrackSwitchModal } from './components/TrackSwitchModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'pathshaala_ai_state_v1';

interface PersistedState {
  profile: StudentProfile;
  activeState: StateCode;
  selectedPathwayId: string;
  completedMilestones: string[];
  completedLearningTasks: string[];
  completedPortfolioItems: string[];
  completedAgentTasks: string[];
  agentConsent: boolean;
}

const DEFAULT_PERSISTED_STATE: PersistedState = {
  profile: DEMO_CLASS_10_TG_PROFILE,
  activeState: 'TG',
  selectedPathwayId: 'cs-ai-mpc',
  completedMilestones: ['s1-m1'],
  completedLearningTasks: [],
  completedPortfolioItems: [],
  completedAgentTasks: [],
  agentConsent: true,
};

function readConsentedStorage(): { consent: boolean; data: PersistedState } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { consent: false, data: DEFAULT_PERSISTED_STATE };
    const parsed = JSON.parse(raw) as { consent?: boolean; data?: PersistedState };
    if (parsed && parsed.consent && parsed.data) {
      return { consent: true, data: parsed.data };
    }
  } catch {
    // Ignore malformed local storage
  }
  return { consent: false, data: DEFAULT_PERSISTED_STATE };
}

export default function App() {
  const initial = useMemo(() => readConsentedStorage(), []);

  const [storageConsent, setStorageConsent] = useState<boolean>(initial.consent);
  const [profile, setProfile] = useState<StudentProfile>(initial.data.profile);
  const [activeState, setActiveState] = useState<StateCode>(initial.data.activeState);
  const [selectedPathwayId, setSelectedPathwayId] = useState<string>(
    initial.data.selectedPathwayId
  );
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(
    initial.data.completedMilestones
  );
  const [completedLearningTasks, setCompletedLearningTasks] = useState<string[]>(
    initial.data.completedLearningTasks
  );
  const [completedPortfolioItems, setCompletedPortfolioItems] = useState<string[]>(
    initial.data.completedPortfolioItems
  );
  const [completedAgentTasks, setCompletedAgentTasks] = useState<string[]>(
    initial.data.completedAgentTasks
  );
  const [agentConsent, setAgentConsent] = useState<boolean>(initial.data.agentConsent);

  const [activeTab, setActiveTab] = useState<DashboardTab>('discovery');
  const [parentView, setParentView] = useState<boolean>(false);
  const [onboardingOpen, setOnboardingOpen] = useState<boolean>(false);
  const [pendingSwitchPathway, setPendingSwitchPathway] = useState<CareerPathway | null>(null);
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Consent-gated localStorage persistence
  useEffect(() => {
    try {
      if (storageConsent) {
        const payload = {
          consent: true,
          data: {
            profile,
            activeState,
            selectedPathwayId,
            completedMilestones,
            completedLearningTasks,
            completedPortfolioItems,
            completedAgentTasks,
            agentConsent,
          },
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [
    storageConsent,
    profile,
    activeState,
    selectedPathwayId,
    completedMilestones,
    completedLearningTasks,
    completedPortfolioItems,
    completedAgentTasks,
    agentConsent,
  ]);

  const pathways = useMemo(
    () => generatePathways(profile, activeState),
    [profile, activeState]
  );

  const selectedPathway = useMemo(
    () => pathways.find((p) => p.id === selectedPathwayId) ?? pathways[0],
    [pathways, selectedPathwayId]
  );

  const roadmapStages = useMemo(
    () => generateRoadmapStages(profile, activeState, selectedPathway),
    [profile, activeState, selectedPathway]
  );

  const sevenDayPlan = useMemo(
    () => generateSevenDayPlan(profile, selectedPathway),
    [profile, selectedPathway]
  );

  const agentTasks = useMemo(
    () => generateAgentTasks(profile, activeState, selectedPathway),
    [profile, activeState, selectedPathway]
  );

  const missingAdvisories = useMemo(() => computeMissingDataAdvisories(profile), [profile]);

  const totalMilestonesCount = roadmapStages.reduce((acc, s) => acc + s.milestones.length, 0);
  const completedMilestonesCount = roadmapStages.reduce(
    (acc, s) => acc + s.milestones.filter((m) => completedMilestones.includes(m.id)).length,
    0
  );
  const roadmapProgressPct =
    totalMilestonesCount > 0
      ? Math.round((completedMilestonesCount / totalMilestonesCount) * 100)
      : 0;

  const triggerBriefSynthesisFeedback = (message: string) => {
    setIsSynthesizing(true);
    setStatusBanner(message);
    setTimeout(() => {
      setIsSynthesizing(false);
    }, 180);
  };

  const handleStateChange = (nextState: StateCode) => {
    setActiveState(nextState);
    setProfile((prev) => ({ ...prev, state: nextState }));
    triggerBriefSynthesisFeedback(
      `Switched active rulebook to ${nextState === 'TG' ? 'Telangana (TG)' : 'Andhra Pradesh (AP)'}.`
    );
  };

  const handleRunDemo = () => {
    setProfile(DEMO_CLASS_10_TG_PROFILE);
    setActiveState('TG');
    setSelectedPathwayId('cs-ai-mpc');
    setCompletedMilestones(['s1-m1']);
    setCompletedLearningTasks([]);
    setCompletedAgentTasks([]);
    setAgentConsent(true);
    setParentView(false);
    setActiveTab('discovery');
    triggerBriefSynthesisFeedback(
      'Demo loaded: Class 10 Student (Telangana – MPC vs. BiPC) with equal Maths, Physics & Biology interest.'
    );
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveProfile = (updated: StudentProfile) => {
    setProfile(updated);
    setActiveState(updated.state);
    triggerBriefSynthesisFeedback('Profile updated and pathways re-aligned.');
  };

  const handleDeleteProfileData = () => {
    setStorageConsent(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setProfile({
      ...DEMO_CLASS_10_TG_PROFILE,
      id: 'reset-profile',
      studentName: 'Student Explorer',
      isDemoProfile: false,
      interests: ['Mathematics', 'Biology'],
      goals: ['Explore verified Telangana & AP pathways'],
    });
    setCompletedMilestones([]);
    setCompletedLearningTasks([]);
    setCompletedPortfolioItems([]);
    setCompletedAgentTasks([]);
    triggerBriefSynthesisFeedback('All local profile data erased from browser storage.');
  };

  const handleNavigateTab = (tab: DashboardTab) => {
    setParentView(false);
    setActiveTab(tab);
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleItem = (setter: React.Dispatch<React.SetStateAction<string[]>>, id: string) => {
    setter((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const dashboardTabs: { id: DashboardTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'discovery', label: 'AI Discovery', icon: Compass },
    { id: 'eligibility', label: 'Eligibility Engine', icon: Scale },
    { id: 'roadmap', label: '8-Stage Roadmap', icon: GitMerge },
    { id: 'upskill', label: 'Learn & Upskill', icon: BookOpen },
    { id: 'showcase', label: 'Build & Showcase', icon: FolderGit2 },
    { id: 'opportunities', label: 'Opportunities', icon: Briefcase },
    { id: 'agent', label: 'AI Career Agent', icon: Sparkles },
    { id: 'support', label: 'TG & AP Hub', icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar
        activeState={activeState}
        onStateChange={handleStateChange}
        parentView={parentView}
        onToggleParentView={() => setParentView((prev) => !prev)}
        onRunDemo={handleRunDemo}
        onNavigateTab={handleNavigateTab}
        onOpenOnboarding={() => setOnboardingOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          activeState={activeState}
          profile={profile}
          selectedPathwayTitle={selectedPathway.title}
          roadmapProgressPct={roadmapProgressPct}
          completedMilestonesCount={completedMilestonesCount}
          totalMilestonesCount={totalMilestonesCount}
          onRunDemo={handleRunDemo}
          onOpenOnboarding={() => setOnboardingOpen(true)}
          onExploreEligibility={() => handleNavigateTab('eligibility')}
        />

        {statusBanner && (
          <div className="mx-auto max-w-[1240px] px-4 pt-5 sm:px-6">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-medium text-blue-950">
              <span>{statusBanner}</span>
              <button
                type="button"
                onClick={() => setStatusBanner(null)}
                className="font-semibold text-blue-700 hover:underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {parentView ? (
          <ParentDashboard
            profile={profile}
            activeState={activeState}
            pathways={pathways}
            selectedPathwayId={selectedPathway.id}
            roadmapProgressPct={roadmapProgressPct}
            completedMilestonesCount={completedMilestonesCount}
            totalMilestonesCount={totalMilestonesCount}
            missingAdvisories={missingAdvisories}
            onSwitchToStudentView={() => setParentView(false)}
          />
        ) : (
          <section id="workspace" className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 space-y-6">
            {/* Dashboard Tabs Bar */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5"
              role="tablist"
              aria-label="PathShaala Career Operating System Modules"
            >
              {dashboardTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Loading Skeleton Feedback during Re-Synthesis */}
            {isSynthesizing ? (
              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6">
                <div className="h-5 w-1/3 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100" />
                <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
                  <div className="h-44 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-44 animate-pulse rounded-lg bg-slate-100" />
                  <div className="h-44 animate-pulse rounded-lg bg-slate-100" />
                </div>
              </div>
            ) : (
              <div>
                {activeTab === 'discovery' && (
                  <CareerDiscovery
                    profile={profile}
                    activeState={activeState}
                    pathways={pathways}
                    selectedPathwayId={selectedPathway.id}
                    missingAdvisories={missingAdvisories}
                    onRequestTrackSwitch={(p) => setPendingSwitchPathway(p)}
                    onOpenOnboarding={() => setOnboardingOpen(true)}
                  />
                )}

                {activeTab === 'eligibility' && <EligibilityEngine activeState={activeState} />}

                {activeTab === 'roadmap' && (
                  <CareerRoadmap
                    stages={roadmapStages}
                    pathway={selectedPathway}
                    activeState={activeState}
                    completedMilestones={completedMilestones}
                    onToggleMilestone={(id) => toggleItem(setCompletedMilestones, id)}
                  />
                )}

                {activeTab === 'upskill' && (
                  <LearnUpskill
                    profile={profile}
                    pathway={selectedPathway}
                    sevenDayPlan={sevenDayPlan}
                    completedTasks={completedLearningTasks}
                    onToggleTask={(id) => toggleItem(setCompletedLearningTasks, id)}
                  />
                )}

                {activeTab === 'showcase' && (
                  <BuildShowcase
                    completedChecklist={completedPortfolioItems}
                    onToggleChecklistItem={(item) => toggleItem(setCompletedPortfolioItems, item)}
                  />
                )}

                {activeTab === 'opportunities' && (
                  <OpportunityDiscovery
                    activeState={activeState}
                    userCategory={profile.category}
                  />
                )}

                {activeTab === 'agent' && (
                  <CareerAgent
                    activePathway={selectedPathway}
                    allPathways={pathways}
                    tasks={agentTasks}
                    completedTaskIds={completedAgentTasks}
                    agentConsent={agentConsent}
                    onToggleAgentConsent={setAgentConsent}
                    onToggleTask={(id) => toggleItem(setCompletedAgentTasks, id)}
                    onRequestTrackSwitch={(p) => setPendingSwitchPathway(p)}
                  />
                )}

                {activeTab === 'support' && <SupportHub activeState={activeState} />}
              </div>
            )}
          </section>
        )}
      </main>

      <Footer
        onRunDemo={handleRunDemo}
        onOpenSupport={() => handleNavigateTab('support')}
      />

      {/* Smart Student Onboarding Modal */}
      <OnboardingWizard
        key={`${profile.id}-${onboardingOpen ? 'open' : 'closed'}`}
        isOpen={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
        profile={profile}
        storageConsent={storageConsent}
        onToggleStorageConsent={setStorageConsent}
        onSaveProfile={handleSaveProfile}
        onDeleteProfileData={handleDeleteProfileData}
      />

      {/* Confirmation Modal before switching Career Tracks */}
      <TrackSwitchModal
        pendingPathway={pendingSwitchPathway}
        currentPathway={selectedPathway}
        onCancel={() => setPendingSwitchPathway(null)}
        onConfirm={() => {
          if (pendingSwitchPathway) {
            setSelectedPathwayId(pendingSwitchPathway.id);
            setCompletedAgentTasks([]);
            triggerBriefSynthesisFeedback(
              `Primary track switched to ${pendingSwitchPathway.title}. Roadmap, 7-day plan, and Agent refreshed.`
            );
            setPendingSwitchPathway(null);
          }
        }}
      />
    </div>
  );
}
