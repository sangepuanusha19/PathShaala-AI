export type StateCode = 'TG' | 'AP';

export type EducationLevel =
  | 'Class 10 (SSC)'
  | 'Intermediate (10+2)'
  | 'Polytechnic Diploma'
  | 'Undergraduate (UG)'
  | 'Final Year / Job-Ready';

export type BudgetPreference =
  | 'Skipped / Prefer Not to Say'
  | 'Government & Fee Reimbursement Focus'
  | 'Moderate (State Counselling Seats)'
  | 'Flexible (All Options)';

export type ReservationCategory =
  | 'Skipped / Not Provided'
  | 'SC / ST'
  | 'BC / EBC / Minority / Disabled'
  | 'Open / General';

export type DashboardTab =
  | 'discovery'
  | 'eligibility'
  | 'roadmap'
  | 'upskill'
  | 'showcase'
  | 'opportunities'
  | 'agent'
  | 'support';

export interface SubjectMarks {
  maths: string;
  physics: string;
  chemistry: string;
  biology: string;
  english: string;
}

export interface StudentProfile {
  id: string;
  studentName: string;
  state: StateCode;
  educationLevel: EducationLevel;
  marksSkipped: boolean;
  marks: SubjectMarks;
  interests: string[];
  goals: string[];
  budget: BudgetPreference;
  category: ReservationCategory;
  collegePreference: string;
  isDemoProfile: boolean;
  updatedAt: string;
}

export interface CareerPathway {
  id: string;
  title: string;
  streamTag: 'MPC' | 'BiPC' | 'MPC or BiPC Bridge';
  summary: string;
  interestMatchReasoning: string;
  mandatoryQualifications: string[];
  entranceExams: {
    name: string;
    portalUrl: string;
    scope: 'State' | 'National';
  }[];
  alternativeRoutes: string[];
  typicalTimeline: string;
  backupOptionSummary: string;
}

export interface EligibilityRule {
  id: string;
  examName: string;
  scope: 'Telangana' | 'Andhra Pradesh' | 'National';
  conductingBody: string;
  targetCourses: string;
  mandatorySubjects: string;
  minimumQualification: string;
  lateralOrBridgeNote?: string;
  portalName: string;
  portalUrl: string;
  cycleVerificationNote: string;
}

export interface RoadmapMilestone {
  id: string;
  label: string;
  detail: string;
}

export interface RoadmapStage {
  stageNumber: number;
  stageKey: string;
  title: string;
  description: string;
  stateGuidance: string;
  milestones: RoadmapMilestone[];
}

export interface LearningPlatform {
  name: string;
  provider: string;
  focus: string;
  url: string;
  cost: 'Free Access';
}

export interface LearningDayPlan {
  day: number;
  theme: string;
  focusArea: string;
  resourcePlatform: string;
  miniTaskId: string;
  miniTaskLabel: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  tier: 'Beginner' | 'Intermediate' | 'Advanced';
  pathwayMatch: string;
  overview: string;
  skillsPracticed: string[];
  buildSteps: string[];
  readmeTemplate: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  category: 'Scholarship & Fee Reimbursement' | 'Hackathon & Innovation' | 'Internship & Research';
  stateScope: 'Telangana' | 'Andhra Pradesh' | 'National (TG & AP Eligible)';
  eligibilitySummary: string;
  portalName: string;
  portalUrl: string;
  isVerifiedPortal: boolean;
  deadlineNote: string;
  missingCategoryImpact?: string;
}

export interface AgentTask {
  id: string;
  week: 1 | 2;
  title: string;
  description: string;
  actionType: 'Explore' | 'Verify' | 'Build' | 'Prepare';
}

export interface MissingDataAdvisory {
  field: string;
  status: 'Missing / Skipped';
  impact: string;
}

export interface PortalEntry {
  id: string;
  state: 'TG' | 'AP' | 'National';
  name: string;
  authority: string;
  purpose: string;
  url: string;
}
