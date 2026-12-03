import {
  AgentTask,
  CareerPathway,
  EligibilityRule,
  LearningDayPlan,
  LearningPlatform,
  MissingDataAdvisory,
  OpportunityItem,
  PortalEntry,
  RoadmapStage,
  ShowcaseProject,
  StateCode,
  StudentProfile,
} from '../types/career';

export const NON_PSYCHOMETRIC_NOTICE =
  'PathShaala AI presents interest- and goal-aligned educational pathways mapped to official admission rules. These suggestions are not psychometric assessments, aptitude certifications, or guaranteed admission predictions.';

export const ZERO_FABRICATION_NOTICE =
  'Cutoffs, rank requirements, tuition fees, scholarship disbursal amounts, and live application dates change every admission cycle and are never estimated here. Always verify cycle-specific announcements on the linked official portals.';

export const DEMO_CLASS_10_TG_PROFILE: StudentProfile = {
  id: 'demo-class10-tg',
  studentName: 'Class 10 Explorer (Telangana)',
  state: 'TG',
  educationLevel: 'Class 10 (SSC)',
  marksSkipped: true,
  marks: {
    maths: '',
    physics: '',
    chemistry: '',
    biology: '',
    english: '',
  },
  interests: ['Mathematics', 'Physics', 'Biology', 'Problem Solving', 'Healthcare Tech'],
  goals: [
    'Compare MPC vs. BiPC before Intermediate admissions',
    'Understand TG EAPCET, JEE Main, NEET-UG & TG POLYCET options',
    'Keep a strong backup route into engineering or life sciences',
  ],
  budget: 'Skipped / Prefer Not to Say',
  category: 'Skipped / Not Provided',
  collegePreference: 'Government, State University & Counselling-Quota Institutions in Telangana',
  isDemoProfile: true,
  updatedAt: '2026-12-03',
};

export const VERIFIED_ELIGIBILITY_RULES: EligibilityRule[] = [
  {
    id: 'tg-eapcet',
    examName: 'TG EAPCET (Telangana EAPCET)',
    scope: 'Telangana',
    conductingBody: 'JNTUH on behalf of TGCHE',
    targetCourses: 'B.E. / B.Tech, Agriculture, Pharmacy & Allied Courses',
    mandatorySubjects:
      'Engineering: 10+2 with MPC (Mathematics, Physics, Chemistry). Agriculture & Pharmacy: BiPC (or MPC for select Pharmacy / Biotechnology courses).',
    minimumQualification: '10+2 (Intermediate) or equivalent recognized by TGBIE / boards',
    lateralOrBridgeNote:
      'Diploma holders from TG POLYCET enter 2nd-year B.Tech laterally via TG ECET.',
    portalName: 'TGCHE Official Portal',
    portalUrl: 'https://tgche.ac.in',
    cycleVerificationNote: 'Check annual notification for qualifying marks & counselling schedule.',
  },
  {
    id: 'tg-polycet',
    examName: 'TG POLYCET',
    scope: 'Telangana',
    conductingBody: 'SBTET Telangana',
    targetCourses: '3-Year Engineering & Non-Engineering Polytechnic Diplomas',
    mandatorySubjects: 'Class 10 (SSC) core subjects (Maths, Science, English)',
    minimumQualification: 'Class 10 (SSC) passed or appearing',
    lateralOrBridgeNote:
      'Provides direct lateral entry route into 2nd-year B.Tech via TG ECET (tgche.ac.in).',
    portalName: 'Telangana State Portal',
    portalUrl: 'https://telangana.gov.in',
    cycleVerificationNote: 'Verify SBTET notification dates and polytechnic seat matrix.',
  },
  {
    id: 'tg-ecet',
    examName: 'TG ECET',
    scope: 'Telangana',
    conductingBody: 'TGCHE',
    targetCourses: 'Lateral Entry into 2nd-Year B.E. / B.Tech & B.Pharmacy',
    mandatorySubjects: 'Relevant 3-Year Polytechnic Diploma or B.Sc. (Mathematics) stream',
    minimumQualification: 'Completed Polytechnic Diploma (e.g., via TG POLYCET)',
    portalName: 'TGCHE Official Portal',
    portalUrl: 'https://tgche.ac.in',
    cycleVerificationNote: 'Verify stream-wise eligibility and lateral entry seat rules.',
  },
  {
    id: 'ap-eapcet',
    examName: 'AP EAPCET (Andhra Pradesh EAPCET)',
    scope: 'Andhra Pradesh',
    conductingBody: 'JNTUK on behalf of APSCHE',
    targetCourses: 'B.E. / B.Tech, Agriculture & Pharmacy',
    mandatorySubjects:
      'Engineering: 10+2 with MPC (Mathematics, Physics, Chemistry). Agriculture & Pharmacy: 10+2 with BiPC.',
    minimumQualification: '10+2 (Intermediate) or equivalent recognized by BIEAP / boards',
    lateralOrBridgeNote:
      'Diploma holders from AP POLYCET transition into 2nd-year B.Tech via AP ECET.',
    portalName: 'AP State Portal',
    portalUrl: 'https://ap.gov.in',
    cycleVerificationNote: 'Check APSCHE information bulletin for current cycle dates.',
  },
  {
    id: 'ap-polycet',
    examName: 'AP POLYCET',
    scope: 'Andhra Pradesh',
    conductingBody: 'SBTET Andhra Pradesh',
    targetCourses: '3-Year Polytechnic Diploma Programmes',
    mandatorySubjects: 'Class 10 (SSC) Mathematics, Physical Science & General Subjects',
    minimumQualification: 'Class 10 (SSC) passed or appearing',
    lateralOrBridgeNote:
      'Leads to 3-year Diploma with lateral entry to 2nd-year B.Tech via AP ECET.',
    portalName: 'AP POLYCET Official Portal',
    portalUrl: 'https://polycetap.nic.in',
    cycleVerificationNote: 'Check SBTET AP portal for hall tickets and counselling schedule.',
  },
  {
    id: 'jee-main',
    examName: 'JEE Main',
    scope: 'National',
    conductingBody: 'National Testing Agency (NTA)',
    targetCourses: 'B.E. / B.Tech at NITs, IIITs, CFTIs & JEE Advanced Qualification',
    mandatorySubjects:
      '10+2 with Physics, Mathematics, and Chemistry / Biotechnology / Biology / Technical Vocational subject',
    minimumQualification: '10+2 (or appearing) with required subject combination',
    portalName: 'NTA Official Portal',
    portalUrl: 'https://nta.nic.in',
    cycleVerificationNote: 'Check NTA information bulletin for session dates & attempt rules.',
  },
  {
    id: 'neet-ug',
    examName: 'NEET-UG',
    scope: 'National',
    conductingBody: 'National Testing Agency (NTA)',
    targetCourses: 'MBBS, BDS, AYUSH & Allied Medical Admissions',
    mandatorySubjects: '10+2 with Physics, Chemistry, Biology / Biotechnology, and English',
    minimumQualification: '10+2 (or appearing) with PCB + English',
    portalName: 'NTA Official Portal',
    portalUrl: 'https://nta.nic.in',
    cycleVerificationNote: 'Check NTA NEET-UG bulletin for age, subject & counselling updates.',
  },
];

export const VERIFIED_PORTALS: PortalEntry[] = [
  {
    id: 'tg-tgche',
    state: 'TG',
    name: 'TGCHE (TG EAPCET & TG ECET)',
    authority: 'Telangana Council of Higher Education / JNTUH',
    purpose: 'Engineering, Agriculture, Pharmacy & Lateral Entry Admissions',
    url: 'https://tgche.ac.in',
  },
  {
    id: 'tg-polycet-portal',
    state: 'TG',
    name: 'Telangana State Portal (TG POLYCET / SBTET)',
    authority: 'Government of Telangana / SBTET Telangana',
    purpose: 'Class 10 Polytechnic Diploma Admissions & State Services',
    url: 'https://telangana.gov.in',
  },
  {
    id: 'tg-epass',
    state: 'TG',
    name: 'Telangana ePASS',
    authority: 'Centre for Good Governance (CGG), Telangana',
    purpose: 'Post-Matric Scholarships & Tuition Fee Reimbursement (SC/ST/BC/EBC/Minority/Disabled)',
    url: 'https://cgg.gov.in',
  },
  {
    id: 'tg-bie',
    state: 'TG',
    name: 'TGBIE (Telangana Intermediate Board)',
    authority: 'Telangana Board of Intermediate Education via CGG',
    purpose: '10+2 Intermediate Syllabus, MPC / BiPC Groups & Exam Services',
    url: 'https://cgg.gov.in',
  },
  {
    id: 'ap-eapcet-portal',
    state: 'AP',
    name: 'AP State Portal (AP EAPCET / APSCHE)',
    authority: 'APSCHE / JNTUK & Government of Andhra Pradesh',
    purpose: 'Engineering, Agriculture & Pharmacy Entrance Admissions',
    url: 'https://ap.gov.in',
  },
  {
    id: 'ap-polycet-portal',
    state: 'AP',
    name: 'AP POLYCET Portal',
    authority: 'SBTET Andhra Pradesh',
    purpose: 'Class 10 Polytechnic Diploma Entrance & AP ECET Lateral Pathway',
    url: 'https://polycetap.nic.in',
  },
  {
    id: 'ap-jnanabhumi',
    state: 'AP',
    name: 'Jnanabhumi (AP Scholarships)',
    authority: 'Government of Andhra Pradesh',
    purpose: 'Post-Matric Scholarships, Vidya Deevena & Vasathi Deevena',
    url: 'https://ap.gov.in',
  },
  {
    id: 'ap-bie',
    state: 'AP',
    name: 'BIEAP (AP Intermediate Board)',
    authority: 'Board of Intermediate Education, Andhra Pradesh',
    purpose: '10+2 Intermediate Curriculum, MPC / BiPC Records & Academic Services',
    url: 'https://apcfss.in',
  },
  {
    id: 'nat-nta',
    state: 'National',
    name: 'NTA (JEE Main & NEET-UG)',
    authority: 'National Testing Agency',
    purpose: 'National Engineering (JEE Main) & Medical (NEET-UG) Entrance Examinations',
    url: 'https://nta.nic.in',
  },
];

export const VERIFIED_LEARNING_PLATFORMS: LearningPlatform[] = [
  {
    name: 'NPTEL',
    provider: 'IITs & IISc',
    focus: 'Engineering, Mathematics, Computer Science, Biotechnology & Basic Sciences',
    url: 'https://nptel.ac.in',
    cost: 'Free Access',
  },
  {
    name: 'SWAYAM',
    provider: 'Ministry of Education, Govt. of India',
    focus: 'Class 11–12 NCERT, Undergraduate STEM & Skill Modules',
    url: 'https://swayam.gov.in',
    cost: 'Free Access',
  },
  {
    name: 'Khan Academy India',
    provider: 'Khan Academy',
    focus: 'Class 10–12 Mathematics, Physics, Chemistry & Biology Foundations',
    url: 'https://www.khanacademy.org',
    cost: 'Free Access',
  },
  {
    name: 'Official Technical Documentation',
    provider: 'Python Software Foundation & MDN Web Docs',
    focus: 'Programming fundamentals, data literacy & problem solving',
    url: 'https://docs.python.org/3/',
    cost: 'Free Access',
  },
];

export function computeMissingDataAdvisories(profile: StudentProfile): MissingDataAdvisory[] {
  const advisories: MissingDataAdvisory[] = [];

  if (profile.marksSkipped) {
    advisories.push({
      field: 'Subject Marks (Maths, Physics, Chemistry, Biology, English)',
      status: 'Missing / Skipped',
      impact:
        'Subject readiness cannot be verified against Intermediate or entrance qualifying minima. PathShaala AI avoids guessing scores and treats all eligible streams equally based on stated interests.',
    });
  } else {
    const anyEmpty = Object.values(profile.marks).some((val) => val.trim() === '');
    if (anyEmpty) {
      advisories.push({
        field: 'Partial Subject Marks',
        status: 'Missing / Skipped',
        impact:
          'Some subject scores were left blank. Verify minimum aggregate subject requirements directly on TGCHE/APSCHE/NTA notifications.',
      });
    }
  }

  if (profile.budget === 'Skipped / Prefer Not to Say') {
    advisories.push({
      field: 'Education Budget Range',
      status: 'Missing / Skipped',
      impact:
        'College affordability filtering is paused. We prioritize public state-counselling routes and link official fee-reimbursement portals without estimating fees.',
    });
  }

  if (profile.category === 'Skipped / Not Provided') {
    advisories.push({
      field: 'Social / Income Category for Scholarships',
      status: 'Missing / Skipped',
      impact:
        profile.state === 'TG'
          ? 'Exact eligibility under Telangana ePASS (SC, ST, BC, EBC, Minority, Disabled) cannot be pre-screened. Review criteria directly on cgg.gov.in.'
          : 'Exact eligibility under AP Jnanabhumi (Vidya Deevena / Vasathi Deevena) cannot be pre-screened. Review criteria directly on ap.gov.in.',
    });
  }

  return advisories;
}

export function generatePathways(profile: StudentProfile, activeState: StateCode): CareerPathway[] {
  const isTG = activeState === 'TG';
  const eapcetName = isTG ? 'TG EAPCET' : 'AP EAPCET';
  const eapcetUrl = isTG ? 'https://tgche.ac.in' : 'https://ap.gov.in';
  const polycetName = isTG ? 'TG POLYCET' : 'AP POLYCET';
  const polycetUrl = isTG ? 'https://telangana.gov.in' : 'https://polycetap.nic.in';
  const ecetName = isTG ? 'TG ECET' : 'AP ECET';
  const interBoard = isTG ? 'TGBIE' : 'BIEAP';

  const hasBioInterest = profile.interests.some((i) =>
    /bio|med|health|life|pharma/i.test(i)
  );
  const hasMathTechInterest = profile.interests.some((i) =>
    /math|phys|comp|ai|code|tech|eng/i.test(i)
  );

  // Default / balanced MPC vs BiPC comparison (matches Demo Preset & balanced interests)
  const csPathway: CareerPathway = {
    id: 'cs-ai-mpc',
    title: 'Computer Science & AI Engineering (MPC)',
    streamTag: 'MPC',
    summary:
      'Builds software systems, algorithms, and applied computing foundations through Intermediate MPC or Polytechnic Diploma pathways.',
    interestMatchReasoning: hasMathTechInterest
      ? 'Aligned with stated interests in Mathematics, Physics, and structured problem solving.'
      : 'Strong quantitative pathway if you enjoy logical reasoning and software creation.',
    mandatoryQualifications: [
      `10+2 (${interBoard}) with Mathematics, Physics & Chemistry (MPC) for ${eapcetName} Engineering`,
      '10+2 with Physics, Mathematics & Chemistry/Biotech/Biology/Technical Vocational subject for JEE Main',
    ],
    entranceExams: [
      { name: eapcetName, portalUrl: eapcetUrl, scope: 'State' },
      { name: 'JEE Main', portalUrl: 'https://nta.nic.in', scope: 'National' },
      { name: `${polycetName} → ${ecetName}`, portalUrl: polycetUrl, scope: 'State' },
    ],
    alternativeRoutes: [
      `Class 10 (SSC) → ${polycetName} (3-Year CSE/ECE Diploma) → ${ecetName} → Lateral Entry into 2nd-Year B.Tech`,
      '10+2 MPC → B.Sc. (Computer Science / Mathematics) → MCA / M.Sc. Data Science',
    ],
    typicalTimeline:
      profile.educationLevel === 'Class 10 (SSC)'
        ? '2 years Intermediate (MPC) + 4 years B.Tech (or 3 years Polytechnic Diploma + 3 years lateral B.Tech)'
        : 'Degree progression depends on current semester; check state counselling timelines',
    backupOptionSummary: `${polycetName} offers a hands-on 3-year Diploma after Class 10 with lateral entry to 2nd-year B.Tech via ${ecetName}.`,
  };

  const bioEngPathway: CareerPathway = {
    id: 'biomed-biotech-bridge',
    title: 'Biomedical / Biotechnology Engineering (MPC or BiPC Bridge)',
    streamTag: 'MPC or BiPC Bridge',
    summary:
      'Combines engineering principles with biology and medical devices—bridging Maths, Physics, and Biology interests.',
    interestMatchReasoning:
      hasBioInterest && hasMathTechInterest
        ? 'Matches equal curiosity in Biology, Physics, and Mathematics without locking out technical engineering early.'
        : 'Connects biological sciences with laboratory instrumentation, computation, and healthcare engineering.',
    mandatoryQualifications: [
      `Engineering stream (${eapcetName} / JEE Main): 10+2 MPC (JEE Main permits Physics, Maths + Biology/Biotech as 3rd subject)`,
      `Select Pharmacy & Biotechnology streams (${eapcetName}): BiPC (or MPC for select Pharmacy/Biotech courses in TG)`,
    ],
    entranceExams: [
      { name: eapcetName, portalUrl: eapcetUrl, scope: 'State' },
      { name: 'JEE Main', portalUrl: 'https://nta.nic.in', scope: 'National' },
      { name: 'NEET-UG (for Allied/Life-Science options)', portalUrl: 'https://nta.nic.in', scope: 'National' },
    ],
    alternativeRoutes: [
      `10+2 MPC (optionally with Biology exposure) → ${eapcetName} / JEE Main → B.Tech Biotechnology or Biomedical Engineering`,
      `10+2 BiPC → ${eapcetName} (Agriculture & Pharmacy stream) → B.Pharmacy / B.Sc. Biotechnology`,
    ],
    typicalTimeline: '2 years Intermediate + 4 years B.Tech / B.Pharmacy (or 3 years B.Sc. + M.Sc.)',
    backupOptionSummary:
      'Choosing MPC keeps B.Tech Biotechnology & select Pharmacy courses open; choosing BiPC opens Pharmacy, Agriculture, and Life Sciences.',
  };

  const medicinePathway: CareerPathway = {
    id: 'medicine-allied-bipc',
    title: 'Medicine & Allied Health Sciences (BiPC)',
    streamTag: 'BiPC',
    summary:
      'Focuses on clinical medicine, dentistry, pharmacy, and agricultural/life sciences rooted in Biology, Physics, and Chemistry.',
    interestMatchReasoning: hasBioInterest
      ? 'Aligned with stated interest in Biology, human sciences, and healthcare impact.'
      : 'Ideal if you want direct patient care, clinical diagnostics, or pharmaceutical sciences.',
    mandatoryQualifications: [
      `10+2 (${interBoard}) with Physics, Chemistry, Biology / Biotechnology & English for NEET-UG`,
      `10+2 with BiPC for ${eapcetName} Agriculture & Pharmacy counselling`,
    ],
    entranceExams: [
      { name: 'NEET-UG', portalUrl: 'https://nta.nic.in', scope: 'National' },
      { name: `${eapcetName} (Agri & Pharmacy)`, portalUrl: eapcetUrl, scope: 'State' },
    ],
    alternativeRoutes: [
      `10+2 BiPC → ${eapcetName} → B.Pharmacy / B.Sc. Agriculture / Veterinary & Allied Health`,
      '10+2 BiPC → B.Sc. Nursing / Physiotherapy / Clinical Diagnostics & Public Health',
    ],
    typicalTimeline: '2 years Intermediate (BiPC) + 4 to 5.5 years Undergraduate Degree',
    backupOptionSummary: `${eapcetName} Agriculture & Pharmacy stream provides strong state-level degree options alongside NEET-UG.`,
  };

  if (profile.educationLevel === 'Polytechnic Diploma') {
    return [
      {
        ...csPathway,
        title: 'Lateral-Entry B.Tech via ECET (Diploma → 2nd Year B.Tech)',
        mandatoryQualifications: [
          `Completed 3-Year Polytechnic Diploma (SBTET ${isTG ? 'Telangana' : 'AP'})`,
          `Qualify ${ecetName} for lateral entry directly into 2nd-year B.E./B.Tech`,
        ],
        entranceExams: [{ name: ecetName, portalUrl: isTG ? 'https://tgche.ac.in' : 'https://polycetap.nic.in', scope: 'State' }],
      },
      bioEngPathway,
      medicinePathway,
    ];
  }

  return [csPathway, bioEngPathway, medicinePathway];
}

export function generateRoadmapStages(
  profile: StudentProfile,
  activeState: StateCode,
  pathway: CareerPathway
): RoadmapStage[] {
  const isTG = activeState === 'TG';
  const eapcetName = isTG ? 'TG EAPCET' : 'AP EAPCET';
  const polycetName = isTG ? 'TG POLYCET' : 'AP POLYCET';
  const ecetName = isTG ? 'TG ECET' : 'AP ECET';
  const interBoard = isTG ? 'TGBIE' : 'BIEAP';
  const scholarshipPortal = isTG ? 'Telangana ePASS (cgg.gov.in)' : 'Jnanabhumi (ap.gov.in)';

  return [
    {
      stageNumber: 1,
      stageKey: 'class10',
      title: 'Class 10 (SSC)',
      description: 'Strengthen Maths, Science & English concepts and decide between Intermediate (10+2) or Polytechnic Diploma.',
      stateGuidance: `Eligible to appear for ${polycetName} if interested in a 3-year Diploma after Class 10.`,
      milestones: [
        {
          id: 's1-m1',
          label: 'Compare MPC vs. BiPC syllabus chapters using NCERT/state textbooks',
          detail: 'Spend 1 week testing real Algebra/Mechanics problems alongside Cell Biology & Organic Chemistry.',
        },
        {
          id: 's1-m2',
          label: `Check ${polycetName} vs. ${interBoard} Intermediate options with family`,
          detail: 'Decide whether you prefer a 2-year 10+2 academic track or a 3-year practical Polytechnic Diploma.',
        },
      ],
    },
    {
      stageNumber: 2,
      stageKey: 'inter-diploma',
      title: 'Inter / Diploma',
      description: `Enroll in ${interBoard} Intermediate (${pathway.streamTag}) or a 3-year SBTET Polytechnic Diploma.`,
      stateGuidance: `Track ${scholarshipPortal} guidelines if eligible for post-matric fee reimbursement.`,
      milestones: [
        {
          id: 's2-m1',
          label: 'Lock mandatory 10+2 subject group without closing desired doors',
          detail: 'MPC keeps Engineering & select Pharmacy/Biotech open; BiPC is mandatory for MBBS/NEET-UG.',
        },
        {
          id: 's2-m2',
          label: 'Build weekly problem-solving notebooks aligned to board + entrance concepts',
          detail: 'Use SWAYAM & Khan Academy to clear foundational gaps early.',
        },
      ],
    },
    {
      stageNumber: 3,
      stageKey: 'entrance',
      title: 'Entrance Exam',
      description: `Prepare for ${eapcetName}, national exams (JEE Main / NEET-UG), or lateral entry (${ecetName}).`,
      stateGuidance: `Verify official ${eapcetName} and NTA bulletins directly before registering.`,
      milestones: [
        {
          id: 's3-m1',
          label: 'Verify subject eligibility & required documents on official portal',
          detail: 'Never rely on third-party coaching rumours for exam dates or eligibility changes.',
        },
        {
          id: 's3-m2',
          label: 'Complete timed mock practice sets with error analysis logs',
          detail: 'Focus on accuracy and conceptual speed across core chapters.',
        },
      ],
    },
    {
      stageNumber: 4,
      stageKey: 'degree',
      title: 'Degree',
      description: 'Enter B.E./B.Tech, B.Pharmacy, MBBS, or B.Sc. through verified state/national counselling.',
      stateGuidance: `Participate in ${isTG ? 'TGCHE' : 'APSCHE'} web counselling and verify college affiliation.`,
      milestones: [
        {
          id: 's4-m1',
          label: 'Shortlist branches & institutions during official counselling',
          detail: 'Prioritize accredited curriculum, lab facilities, and transparent fee structure.',
        },
        {
          id: 's4-m2',
          label: `Submit ${scholarshipPortal} application if eligible`,
          detail: 'Keep income, caste, and bonafide certificates ready as listed on the official portal.',
        },
      ],
    },
    {
      stageNumber: 5,
      stageKey: 'skills',
      title: 'Skills',
      description: 'Bridge classroom theory with industry-ready technical and laboratory skills via NPTEL & documentation.',
      stateGuidance: 'Combine state university coursework with free verified MOOC certifications.',
      milestones: [
        {
          id: 's5-m1',
          label: 'Complete at least 2 structured NPTEL / SWAYAM foundational courses',
          detail: 'For CS/Biomed: Python & Statistics; for BiPC: Molecular Biology & Lab Informatics.',
        },
        {
          id: 's5-m2',
          label: 'Learn Git, technical writing & structured problem breakdown',
          detail: 'Document experiments and code cleanly from Year 1.',
        },
      ],
    },
    {
      stageNumber: 6,
      stageKey: 'projects',
      title: 'Projects',
      description: 'Build verifiable mini-projects and publish clear GitHub READMEs or lab case studies.',
      stateGuidance: 'Focus on regional problems in Telangana & AP (agriculture, health access, water, transit).',
      milestones: [
        {
          id: 's6-m1',
          label: 'Ship 1 beginner project and 1 domain-specific capstone project',
          detail: 'Include problem statement, methodology, data sources, and limitations.',
        },
        {
          id: 's6-m2',
          label: 'Verify portfolio checklist & reproducibility steps',
          detail: 'Ensure anyone can read your README and test your work.',
        },
      ],
    },
    {
      stageNumber: 7,
      stageKey: 'opportunities',
      title: 'Opportunities',
      description: 'Apply for national hackathons, summer research fellowships, and verified internships.',
      stateGuidance: `Monitor ${isTG ? 'Telangana' : 'Andhra Pradesh'} university innovation cells and national portals.`,
      milestones: [
        {
          id: 's7-m1',
          label: 'Participate in 1 team hackathon or inter-collegiate technical symposium',
          detail: 'Collaborate across disciplines (e.g., CS + Biology teams).',
        },
        {
          id: 's7-m2',
          label: 'Apply to summer research or industry internships with project links',
          detail: 'Tailor applications to specific labs or engineering teams.',
        },
      ],
    },
    {
      stageNumber: 8,
      stageKey: 'first-job',
      title: 'First Job',
      description: 'Transition into full-time engineering, clinical/pharma, or postgraduate research roles.',
      stateGuidance: 'Keep skills portfolio and verified academic transcripts organized for campus & off-campus drives.',
      milestones: [
        {
          id: 's8-m1',
          label: 'Prepare structured technical / clinical portfolio & mock interviews',
          detail: 'Explain project trade-offs clearly without memorized buzzwords.',
        },
        {
          id: 's8-m2',
          label: 'Evaluate job offers or higher-study entrance options calmly',
          detail: 'Assess learning curve, mentorship, and long-term career alignment.',
        },
      ],
    },
  ];
}

export function generateSevenDayPlan(
  profile: StudentProfile,
  pathway: CareerPathway
): LearningDayPlan[] {
  if (profile.educationLevel === 'Class 10 (SSC)' && profile.isDemoProfile) {
    return [
      {
        day: 1,
        theme: 'Day 1 · Stream Mapping (MPC vs. BiPC)',
        focusArea: 'Compare Class 11–12 Mathematics (Sets, Functions) vs. Biology (Biological Classification)',
        resourcePlatform: 'SWAYAM / NCERT Free Textbooks',
        miniTaskId: 'day-1-task',
        miniTaskLabel: 'Write a 5-line reflection comparing which textbook chapter felt more engaging.',
      },
      {
        day: 2,
        theme: 'Day 2 · Physics in Both Worlds',
        focusArea: 'Kinematics & Vectors (shared foundation for both JEE/EAPCET and NEET-UG)',
        resourcePlatform: 'Khan Academy India',
        miniTaskId: 'day-2-task',
        miniTaskLabel: 'Solve 10 foundational motion & vector numericals without calculator assistance.',
      },
      {
        day: 3,
        theme: 'Day 3 · Computational Thinking (CS & AI Taste)',
        focusArea: 'Basic Python variables, loops, and logic flowcharts',
        resourcePlatform: 'Official Python Docs & Khan Academy',
        miniTaskId: 'day-3-task',
        miniTaskLabel: 'Write a small pseudocode or Python script to calculate percentage averages.',
      },
      {
        day: 4,
        theme: 'Day 4 · Biosciences & Medical Foundations',
        focusArea: 'Cell Structure, Enzymes & Human Physiology basics',
        resourcePlatform: 'Khan Academy Biology',
        miniTaskId: 'day-4-task',
        miniTaskLabel: 'Draw and label a clean 1-page diagram explaining cellular respiration steps.',
      },
      {
        day: 5,
        theme: 'Day 5 · Biomedical Bridge Exploration',
        focusArea: 'How sensors, imaging & software assist doctors (Biomedical Engineering overview)',
        resourcePlatform: 'NPTEL Introductory Lectures',
        miniTaskId: 'day-5-task',
        miniTaskLabel: 'List 3 medical devices (e.g., ECG, pulse oximeter) and identify their Physics/Biology principles.',
      },
      {
        day: 6,
        theme: 'Day 6 · Polytechnic & Backup Route Audit',
        focusArea: 'Review TG POLYCET Diploma + TG ECET lateral entry vs. 2-year Intermediate',
        resourcePlatform: 'telangana.gov.in & tgche.ac.in',
        miniTaskId: 'day-6-task',
        miniTaskLabel: 'Discuss Intermediate vs. Polytechnic Diploma trade-offs with parents.',
      },
      {
        day: 7,
        theme: 'Day 7 · Decision Summary & Week-2 Prep',
        focusArea: 'Review your 6-day notes across Maths, Coding, and Biology',
        resourcePlatform: 'PathShaala AI Career Agent',
        miniTaskId: 'day-7-task',
        miniTaskLabel: 'Rank your top 2 preferred streams and check off Week-1 Agent tasks.',
      },
    ];
  }

  return [
    {
      day: 1,
      theme: `Day 1 · Core Concept Audit (${pathway.streamTag})`,
      focusArea: `Identify top 3 prerequisite topics for ${pathway.title}`,
      resourcePlatform: 'NPTEL & SWAYAM',
      miniTaskId: 'day-1-task',
      miniTaskLabel: 'List your strongest and weakest prerequisite chapters in a study log.',
    },
    {
      day: 2,
      theme: 'Day 2 · Quantitative & Analytical Practice',
      focusArea: 'Timed conceptual problem solving with error tagging',
      resourcePlatform: 'Khan Academy India',
      miniTaskId: 'day-2-task',
      miniTaskLabel: 'Complete 15 practice questions and record why any mistakes happened.',
    },
    {
      day: 3,
      theme: 'Day 3 · Applied Tools & Technical Literacy',
      focusArea: pathway.streamTag === 'BiPC' ? 'Scientific data interpretation & lab graphs' : 'Python / algorithmic logic building',
      resourcePlatform: 'Official Documentation / NPTEL',
      miniTaskId: 'day-3-task',
      miniTaskLabel: 'Build a clean 1-page summary sheet or small working script.',
    },
    {
      day: 4,
      theme: 'Day 4 · Entrance Syllabus Alignment',
      focusArea: `Map your daily topics against ${pathway.entranceExams[0]?.name ?? 'target entrance'} syllabus`,
      resourcePlatform: 'Official Exam Portal',
      miniTaskId: 'day-4-task',
      miniTaskLabel: 'Download and bookmark the official exam information bulletin.',
    },
    {
      day: 5,
      theme: 'Day 5 · Domain Case Study',
      focusArea: `Explore real-world applications in ${pathway.title}`,
      resourcePlatform: 'NPTEL Lecture Series',
      miniTaskId: 'day-5-task',
      miniTaskLabel: 'Summarize 1 technical or clinical problem solved by professionals in this field.',
    },
    {
      day: 6,
      theme: 'Day 6 · Mini-Project Prototyping',
      focusArea: 'Draft the scope and README structure for a beginner showcase item',
      resourcePlatform: 'PathShaala Build & Showcase',
      miniTaskId: 'day-6-task',
      miniTaskLabel: 'Write out a problem statement and 3-step execution plan.',
    },
    {
      day: 7,
      theme: 'Day 7 · Weekly Review & Parent Sync',
      focusArea: 'Verify progress and review backup pathways',
      resourcePlatform: 'PathShaala Parent Dashboard',
      miniTaskId: 'day-7-task',
      miniTaskLabel: 'Share your 1-week progress summary and lock next week goals.',
    },
  ];
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'proj-mpc-vs-bipc-sim',
    title: 'Class 10 Subject Interest & Stream Comparison Notebook',
    tier: 'Beginner',
    pathwayMatch: 'Computer Science & AI / Biomedical Bridge',
    overview:
      'Build a structured Python or spreadsheet decision log that tracks your weekly comfort across Maths, Physics, Chemistry, and Biology chapters.',
    skillsPracticed: ['Structured Thinking', 'Basic Python / Spreadsheets', 'Data Logging'],
    buildSteps: [
      'Create a CSV or table with columns: Subject, Chapter Name, Concept Clarity (1-5), Enjoyment Notes.',
      'Write a simple Python script (or formula) that averages enjoyment by MPC vs. BiPC subjects over 14 days.',
      'Export a summary table and document your findings in README.md.',
    ],
    readmeTemplate: `# Stream Exploration Study Log (MPC vs. BiPC)

## Problem Statement
Choosing between MPC and BiPC after Class 10 often relies on hearsay rather than hands-on experience. This project logs real study sessions across Mathematics, Physics, Chemistry, and Biology to reveal genuine subject affinity.

## Tools Used
- Python 3 (csv, statistics modules)
- Official NCERT / State Board syllabus chapters

## How to Run
1. Update \`sessions.csv\` with daily chapter ratings.
2. Run \`python analyze_log.py\` to generate subject averages.

## Disclaimer
Personal learning log only—not a psychometric or aptitude test.`,
  },
  {
    id: 'proj-biomed-pulse-analyzer',
    title: 'Heart-Rate Variability & Health Signal Visualizer',
    tier: 'Intermediate',
    pathwayMatch: 'Biomedical / Biotechnology Engineering',
    overview:
      'Analyze sample ECG/pulse time-series intervals using Python to detect resting vs. post-exercise beats per minute and noise artifacts.',
    skillsPracticed: ['Signal Processing Basics', 'Biology Physiology', 'Python Matplotlib'],
    buildSteps: [
      'Generate or load a clean open-source physiological waveform sample.',
      'Implement a peak-detection threshold loop to calculate beats per minute (BPM).',
      'Plot resting vs. active intervals and document physiological limitations clearly.',
    ],
    readmeTemplate: `# Health Signal & BPM Analyzer

## Overview
An educational biomedical engineering mini-project exploring how simple peak-detection algorithms estimate heart rate from time-series pulse data.

## Key Concepts
- Cardiac cycle & R-R interval physics
- Moving-average noise smoothing in Python
- Edge cases: motion artifacts and sensor drift

## Educational Scope
Built strictly for learning biomedical signal fundamentals; not intended for clinical diagnosis.`,
  },
  {
    id: 'proj-agri-soil-advisor',
    title: 'Telangana & AP Crop-Water Telemetry Dashboard',
    tier: 'Advanced',
    pathwayMatch: 'CS & AI Engineering / Biotechnology / Agri-Tech',
    overview:
      'Design a full-stack web dashboard modeling soil moisture, rainfall deficit alerts, and seasonal crop planning concepts relevant to Deccan & Coastal districts.',
    skillsPracticed: ['TypeScript & React', 'Data Visualization', 'Domain Research'],
    buildSteps: [
      'Define sensor schemas (soil moisture %, ambient temperature, pH) with clear validation bounds.',
      'Build interactive threshold alerts and clean tabular logs for multi-plot comparisons.',
      'Include an explicit data-provenance note distinguishing simulated inputs from live agricultural advisories.',
    ],
    readmeTemplate: `# Regional Crop-Water Telemetry Prototype

## Purpose
Demonstrates how IoT sensor streams and clean web dashboards can support water conservation planning in semi-arid farming zones.

## Architecture
- Frontend: React + TypeScript + Tailwind CSS
- Data Layer: Validated JSON sensor schemas

## Limitations
Uses user-defined sample readings for demonstration; verify real field decisions with local agricultural extension advisories.`,
  },
];

export const PORTFOLIO_CHECKLIST: string[] = [
  'State the real-world problem clearly in 2 sentences without buzzwords.',
  'List verified data sources or formulas used and note any educational assumptions.',
  'Include clean screenshots or terminal output showing the project actually works.',
  'Provide step-by-step setup instructions so a mentor or recruiter can run it.',
  'Add a "What I Learned & Next Improvements" section to show reflection.',
];

export function generateOpportunities(activeState: StateCode): OpportunityItem[] {
  const isTG = activeState === 'TG';
  return [
    {
      id: 'opp-state-scholarship',
      title: isTG
        ? 'Telangana ePASS — Post-Matric Scholarships & Tuition Fee Reimbursement'
        : 'AP Jnanabhumi — Vidya Deevena & Vasathi Deevena Scholarships',
      category: 'Scholarship & Fee Reimbursement',
      stateScope: isTG ? 'Telangana' : 'Andhra Pradesh',
      eligibilitySummary: isTG
        ? 'Official Telangana portal for eligible SC, ST, BC, EBC, Minority, and Disabled students pursuing post-matric courses (Intermediate, Polytechnic, UG/PG).'
        : 'Official Andhra Pradesh portal for Post-Matric Scholarships (Vidya Deevena & Vasathi Deevena) for eligible students pursuing post-matric education.',
      portalName: isTG ? 'Telangana ePASS (cgg.gov.in)' : 'Jnanabhumi (ap.gov.in)',
      portalUrl: isTG ? 'https://cgg.gov.in' : 'https://ap.gov.in',
      isVerifiedPortal: true,
      deadlineNote: 'Check official portal for annual registration & renewal dates and income criteria.',
      missingCategoryImpact:
        'Because category/income details are not pre-screened here, verify exact eligibility criteria directly on the official portal.',
    },
    {
      id: 'opp-sih',
      title: 'Smart India Hackathon (SIH) — Junior & Senior Student Innovation Tracks',
      category: 'Hackathon & Innovation',
      stateScope: 'National (TG & AP Eligible)',
      eligibilitySummary:
        'Nationwide problem-solving competition inviting school and college student teams to build hardware or software solutions for ministry and industry problem statements.',
      portalName: 'Ministry of Education Innovation Cell / SWAYAM Info',
      portalUrl: 'https://swayam.gov.in',
      isVerifiedPortal: true,
      deadlineNote: 'Check annual problem statement release & school/college SPOC nomination window.',
    },
    {
      id: 'opp-nptel-intern',
      title: 'NPTEL & IIT / IISc Summer Research & Course Topper Pathways',
      category: 'Internship & Research',
      stateScope: 'National (TG & AP Eligible)',
      eligibilitySummary:
        'Free access to IIT/IISc video courses across CS, Biotechnology, Maths, and Physics; eligible exam toppers may apply for institutional research internships.',
      portalName: 'NPTEL Official Portal',
      portalUrl: 'https://nptel.ac.in',
      isVerifiedPortal: true,
      deadlineNote: 'Check semester-wise course enrollment and certification exam windows on NPTEL.',
    },
    {
      id: 'opp-poly-bridge',
      title: isTG
        ? 'Telangana SBTET Diploma & Lateral-Entry Engineering Route'
        : 'Andhra Pradesh SBTET Diploma & Lateral-Entry Engineering Route',
      category: 'Internship & Research',
      stateScope: isTG ? 'Telangana' : 'Andhra Pradesh',
      eligibilitySummary: isTG
        ? 'Class 10 students entering 3-year Diploma via TG POLYCET gain industry workshop training and lateral entry to 2nd-year B.Tech via TG ECET.'
        : 'Class 10 students entering 3-year Diploma via AP POLYCET gain practical workshop training and lateral entry to 2nd-year B.Tech via AP ECET.',
      portalName: isTG ? 'telangana.gov.in / tgche.ac.in' : 'polycetap.nic.in / ap.gov.in',
      portalUrl: isTG ? 'https://telangana.gov.in' : 'https://polycetap.nic.in',
      isVerifiedPortal: true,
      deadlineNote: 'Check SBTET admission schedule and institutional training calendars.',
    },
  ];
}

export function generateAgentTasks(
  profile: StudentProfile,
  activeState: StateCode,
  pathway: CareerPathway
): AgentTask[] {
  const isTG = activeState === 'TG';
  const eapcet = isTG ? 'TG EAPCET' : 'AP EAPCET';
  const polycet = isTG ? 'TG POLYCET' : 'AP POLYCET';
  const scholarship = isTG ? 'Telangana ePASS (cgg.gov.in)' : 'Jnanabhumi (ap.gov.in)';

  return [
    {
      id: 'w1-1',
      week: 1,
      title: `Verify ${pathway.streamTag} mandatory subjects on official portal`,
      description: `Confirm 10+2 subject requirements for ${pathway.entranceExams[0]?.name ?? eapcet} so zero subject combinations are missed.`,
      actionType: 'Verify',
    },
    {
      id: 'w1-2',
      week: 1,
      title: 'Complete Days 1–3 of the 7-Day Learning Plan',
      description:
        profile.educationLevel === 'Class 10 (SSC)'
          ? 'Test real Class 11 Maths, Physics, and Biology concepts side by side before choosing your Intermediate group.'
          : 'Audit core prerequisite chapters and complete your initial diagnostic practice set.',
      actionType: 'Explore',
    },
    {
      id: 'w1-3',
      week: 1,
      title: `Review backup pathway (${polycet} / Allied Sciences) with parents`,
      description: `Open Parent View to walk through the primary track, timeline, and backup option alongside ${scholarship}.`,
      actionType: 'Prepare',
    },
    {
      id: 'w2-1',
      week: 2,
      title: 'Start your Beginner Showcase Mini-Project & README',
      description:
        'Pick one project from Build & Showcase, initialize its folder, and copy the structured README.md template.',
      actionType: 'Build',
    },
    {
      id: 'w2-2',
      week: 2,
      title: 'Enroll in 1 verified free NPTEL or SWAYAM foundational module',
      description: 'Bookmark the official course page and schedule two 45-minute study blocks this week.',
      actionType: 'Explore',
    },
    {
      id: 'w2-3',
      week: 2,
      title: `Check ${scholarship} document checklist & portal notices`,
      description: 'Note required certificates (without guessing amounts or deadlines) and check official portal announcements.',
      actionType: 'Verify',
    },
  ];
}
