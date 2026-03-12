// Learner Dashboard Data Types and Mock Data

export interface LearnerProfile {
  id: string;
  fullName: string;
  email: string;
  institution: string;
  designation: string;
  cohort: 'Cohort 1' | 'Cohort 2';
  enrolledProgramme: string;
  enrollmentDate: string;
  avatarInitials: string;
}

export interface LearnerModule {
  id: string;
  number: number;
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'completed';
  progress: number;
  totalLessons: number;
  completedLessons: number;
  duration: string;
  learningOutcomes: string[];
  resources: ModuleResource[];
  assessments: ModuleAssessment[];
  discussions: Discussion[];
  evidenceRequired: boolean;
  evidenceUploaded: boolean;
  examUnlocked: boolean;
  examCompleted: boolean;
}

export interface ModuleResource {
  id: string;
  title: string;
  type: 'pdf' | 'slides' | 'video' | 'document';
  url: string;
  duration?: string;
  size?: string;
}

export interface ModuleAssessment {
  id: string;
  title: string;
  type: 'quiz' | 'assignment' | 'essay' | 'exam';
  assessmentCategory: 'formative' | 'summative';
  status: 'not-started' | 'in-progress' | 'submitted' | 'graded' | 'locked';
  dueDate: string;
  score?: number;
  maxScore: number;
  attempts?: number;
  maxAttempts?: number;
  passingScore?: number;
  instructions?: string;
}

export interface Discussion {
  id: string;
  title: string;
  author: string;
  authorInitials: string;
  date: string;
  replies: number;
  isNew: boolean;
}

export interface EvidenceUpload {
  id: string;
  moduleId: string;
  moduleName: string;
  fileName: string;
  fileType: string;
  uploadDate: string;
  status: 'pending' | 'approved' | 'rejected';
  feedback?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'info' | 'warning' | 'success';
  isRead: boolean;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  session: string;
  sessionType: 'online-tutorial' | 'in-person-workshop' | 'virtual-workshop' | 'webinar' | 'practical-session';
  type: 'online' | 'in-person';
  status: 'present' | 'absent' | 'excused';
  duration: string;
  facilitator: string;
  moduleId?: string;
  moduleName?: string;
  notes?: string;
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  title: string;
  programmeTitle: string;
  learnerName: string;
  issuedDate?: string;
  completionDate?: string;
  status: 'issued' | 'pending' | 'not-eligible';
  downloadUrl?: string;
  moduleId?: string;
  type: 'module' | 'programme';
  verificationCode?: string;
  digitalSignature?: string;
  signatoryName?: string;
  signatoryTitle?: string;
}

export interface SummativeExam {
  id: string;
  moduleId: string;
  moduleName: string;
  title: string;
  status: 'locked' | 'unlocked' | 'in-progress' | 'submitted' | 'graded';
  unlockDate?: string;
  dueDate?: string;
  duration: string;
  totalQuestions: number;
  passingScore: number;
  maxScore: number;
  score?: number;
  attempts: number;
  maxAttempts: number;
  instructions: string;
}

export interface UpcomingDeadline {
  id: string;
  title: string;
  type: 'assignment' | 'quiz' | 'evidence' | 'exam';
  moduleId: string;
  moduleName: string;
  dueDate: string;
  daysRemaining: number;
}

export interface AttendanceUpload {
  id: string;
  fileName: string;
  uploadDate: string;
  sessionDate: string;
  sessionType: 'online' | 'in-person';
  sessionName: string;
  uploadedBy: string;
  learnersCount: number;
  status: 'processed' | 'pending' | 'error';
}

// Mock Learner Profile
export const mockLearnerProfile: LearnerProfile = {
  id: '1',
  fullName: 'Thabang Jase',
  email: 'thabang.jase@institution.co.za',
  institution: 'Technology Transfer Office - University of Pretoria',
  designation: 'Technology Transfer Officer',
  cohort: 'Cohort 1',
  enrolledProgramme: 'Technology Transfer Professional Development Certificate',
  enrollmentDate: '2026-01-15',
  avatarInitials: 'TJ'
};

// New 6 Modules for TT Environment
export const mockModules: LearnerModule[] = [
  {
    id: 'module-1',
    number: 1,
    title: 'Stakeholder Engagement in the TT Environment',
    description: 'Understanding and effectively engaging with diverse stakeholders in the technology transfer ecosystem, including researchers, industry partners, funders, and policymakers.',
    status: 'completed',
    progress: 100,
    totalLessons: 8,
    completedLessons: 8,
    duration: '5 hours',
    examUnlocked: true,
    examCompleted: true,
    learningOutcomes: [
      'Identify key stakeholders in the technology transfer ecosystem',
      'Develop effective stakeholder mapping and analysis techniques',
      'Apply stakeholder engagement strategies for different contexts',
      'Build and maintain productive relationships with researchers and inventors',
      'Navigate institutional politics and gain buy-in for TT initiatives'
    ],
    resources: [
      { id: 'r1-1', title: 'Stakeholder Mapping Framework', type: 'pdf', url: '#', size: '2.1 MB' },
      { id: 'r1-2', title: 'Module 1 Lecture Slides', type: 'slides', url: '#', size: '4.5 MB' },
      { id: 'r1-3', title: 'Stakeholder Engagement Best Practices', type: 'video', url: '#', duration: '25 min' },
      { id: 'r1-4', title: 'Case Study: University-Industry Partnerships', type: 'pdf', url: '#', size: '1.8 MB' }
    ],
    assessments: [
      { id: 'a1-1', title: 'Stakeholder Identification Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-01-25', score: 85, maxScore: 100, attempts: 1, maxAttempts: 3, passingScore: 60 },
      { id: 'a1-2', title: 'Stakeholder Mapping Assignment', type: 'assignment', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-01-28', score: 92, maxScore: 100, passingScore: 50 },
      { id: 'a1-3', title: 'Engagement Strategy Essay', type: 'essay', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-02-01', score: 88, maxScore: 100, passingScore: 50 },
      { id: 'a1-4', title: 'Module 1 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'graded', dueDate: '2026-02-05', score: 90, maxScore: 100, attempts: 1, maxAttempts: 2, passingScore: 70 }
    ],
    discussions: [
      { id: 'd1-1', title: 'Challenges in engaging resistant researchers', author: 'Dr. Mokoena', authorInitials: 'DM', date: '2026-01-22', replies: 18, isNew: false },
      { id: 'd1-2', title: 'Best practices for industry liaison', author: 'Prof. Ndlovu', authorInitials: 'PN', date: '2026-01-25', replies: 12, isNew: false }
    ],
    evidenceRequired: true,
    evidenceUploaded: true
  },
  {
    id: 'module-2',
    number: 2,
    title: 'Professional Communication, Marketing, and Branding',
    description: 'Mastering professional communication skills for technology transfer, including marketing innovations, building TTO brand identity, and crafting compelling technology narratives.',
    status: 'completed',
    progress: 100,
    totalLessons: 10,
    completedLessons: 10,
    duration: '6 hours',
    examUnlocked: true,
    examCompleted: true,
    learningOutcomes: [
      'Craft compelling technology descriptions for different audiences',
      'Develop marketing materials for technologies and innovations',
      'Build and maintain a strong TTO brand identity',
      'Create effective pitch presentations for technologies',
      'Utilize digital platforms for technology marketing and outreach'
    ],
    resources: [
      { id: 'r2-1', title: 'Technology Marketing Guide', type: 'pdf', url: '#', size: '3.2 MB' },
      { id: 'r2-2', title: 'Branding for TTOs Presentation', type: 'slides', url: '#', size: '6.8 MB' },
      { id: 'r2-3', title: 'Crafting Technology Narratives', type: 'video', url: '#', duration: '30 min' },
      { id: 'r2-4', title: 'Digital Marketing Toolkit', type: 'pdf', url: '#', size: '2.5 MB' }
    ],
    assessments: [
      { id: 'a2-1', title: 'Marketing Fundamentals Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-02-10', score: 95, maxScore: 100, attempts: 1, maxAttempts: 3, passingScore: 60 },
      { id: 'a2-2', title: 'Technology One-Pager Assignment', type: 'assignment', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-02-14', score: 90, maxScore: 100, passingScore: 50 },
      { id: 'a2-3', title: 'Brand Strategy Essay', type: 'essay', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-02-16', score: 87, maxScore: 100, passingScore: 50 },
      { id: 'a2-4', title: 'Module 2 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'graded', dueDate: '2026-02-20', score: 92, maxScore: 100, attempts: 1, maxAttempts: 2, passingScore: 70 }
    ],
    discussions: [
      { id: 'd2-1', title: 'Effective channels for technology marketing', author: 'Ms. Van Wyk', authorInitials: 'VW', date: '2026-02-08', replies: 15, isNew: false },
      { id: 'd2-2', title: 'Building credibility with industry', author: 'Dr. Pillay', authorInitials: 'DP', date: '2026-02-10', replies: 8, isNew: false }
    ],
    evidenceRequired: true,
    evidenceUploaded: true
  },
  {
    id: 'module-3',
    number: 3,
    title: 'Industry Engagement and Matchmaking',
    description: 'Strategies for identifying, approaching, and partnering with industry players. Learn matchmaking techniques to connect innovations with the right commercial partners.',
    status: 'in-progress',
    progress: 65,
    totalLessons: 9,
    completedLessons: 6,
    duration: '5 hours',
    examUnlocked: false,
    examCompleted: false,
    learningOutcomes: [
      'Identify potential industry partners for specific technologies',
      'Conduct effective technology-industry matchmaking',
      'Develop and manage industry partnership pipelines',
      'Navigate different industry sectors and their requirements',
      'Build long-term strategic partnerships with corporates'
    ],
    resources: [
      { id: 'r3-1', title: 'Industry Engagement Playbook', type: 'pdf', url: '#', size: '2.8 MB' },
      { id: 'r3-2', title: 'Matchmaking Strategies Slides', type: 'slides', url: '#', size: '5.2 MB' },
      { id: 'r3-3', title: 'Industry Partnership Case Studies', type: 'video', url: '#', duration: '35 min' },
      { id: 'r3-4', title: 'Sector Analysis Templates', type: 'document', url: '#', size: '1.5 MB' }
    ],
    assessments: [
      { id: 'a3-1', title: 'Industry Sectors Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'graded', dueDate: '2026-02-25', score: 78, maxScore: 100, attempts: 1, maxAttempts: 3, passingScore: 60 },
      { id: 'a3-2', title: 'Partner Identification Assignment', type: 'assignment', assessmentCategory: 'formative', status: 'in-progress', dueDate: '2026-03-05', maxScore: 100, passingScore: 50 },
      { id: 'a3-3', title: 'Matchmaking Strategy Essay', type: 'essay', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-03-08', maxScore: 100, passingScore: 50 },
      { id: 'a3-4', title: 'Module 3 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'locked', dueDate: '2026-03-12', maxScore: 100, attempts: 0, maxAttempts: 2, passingScore: 70, instructions: 'Complete all formative assessments and lessons to unlock this exam.' }
    ],
    discussions: [
      { id: 'd3-1', title: 'Approaching large corporates vs SMEs', author: 'Mr. Govender', authorInitials: 'MG', date: '2026-02-20', replies: 22, isNew: true },
      { id: 'd3-2', title: 'Virtual vs in-person industry events', author: 'Dr. Botha', authorInitials: 'DB', date: '2026-02-22', replies: 9, isNew: true }
    ],
    evidenceRequired: true,
    evidenceUploaded: false
  },
  {
    id: 'module-4',
    number: 4,
    title: 'Business Law, Negotiations, and Deal Structuring',
    description: 'Essential legal frameworks for technology transfer, negotiation techniques, and structuring deals including licensing agreements, spin-offs, and joint ventures.',
    status: 'not-started',
    progress: 0,
    totalLessons: 12,
    completedLessons: 0,
    duration: '8 hours',
    examUnlocked: false,
    examCompleted: false,
    learningOutcomes: [
      'Understand key legal concepts in IP licensing and technology transfer',
      'Structure licensing agreements and negotiate key terms',
      'Navigate joint venture and spin-off company formations',
      'Apply negotiation strategies for different deal types',
      'Identify and mitigate legal risks in TT transactions'
    ],
    resources: [
      { id: 'r4-1', title: 'IP Licensing Legal Guide', type: 'pdf', url: '#', size: '4.5 MB' },
      { id: 'r4-2', title: 'Deal Structuring Workshop Slides', type: 'slides', url: '#', size: '7.2 MB' },
      { id: 'r4-3', title: 'Negotiation Techniques Masterclass', type: 'video', url: '#', duration: '45 min' },
      { id: 'r4-4', title: 'License Agreement Templates', type: 'document', url: '#', size: '3.1 MB' }
    ],
    assessments: [
      { id: 'a4-1', title: 'Legal Concepts Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-03-18', maxScore: 100, attempts: 0, maxAttempts: 3, passingScore: 60 },
      { id: 'a4-2', title: 'License Agreement Draft', type: 'assignment', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-03-22', maxScore: 100, passingScore: 50 },
      { id: 'a4-3', title: 'Negotiation Case Study Essay', type: 'essay', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-03-25', maxScore: 100, passingScore: 50 },
      { id: 'a4-4', title: 'Module 4 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'locked', dueDate: '2026-03-30', maxScore: 100, attempts: 0, maxAttempts: 2, passingScore: 70, instructions: 'Complete all formative assessments and lessons to unlock this exam.' }
    ],
    discussions: [],
    evidenceRequired: true,
    evidenceUploaded: false
  },
  {
    id: 'module-5',
    number: 5,
    title: 'Funding Sources and Investor Requirements',
    description: 'Comprehensive overview of funding landscapes for technology commercialization, understanding investor expectations, and preparing technologies for investment.',
    status: 'not-started',
    progress: 0,
    totalLessons: 10,
    completedLessons: 0,
    duration: '6 hours',
    examUnlocked: false,
    examCompleted: false,
    learningOutcomes: [
      'Map the funding landscape for technology commercialization in SA',
      'Understand different investor types and their requirements',
      'Prepare technology ventures for investment readiness',
      'Develop compelling investment proposals and pitches',
      'Navigate due diligence processes and investor negotiations'
    ],
    resources: [
      { id: 'r5-1', title: 'SA Funding Landscape Overview', type: 'pdf', url: '#', size: '3.8 MB' },
      { id: 'r5-2', title: 'Investor Requirements Presentation', type: 'slides', url: '#', size: '5.5 MB' },
      { id: 'r5-3', title: 'Investment Readiness Workshop', type: 'video', url: '#', duration: '40 min' },
      { id: 'r5-4', title: 'Funding Application Templates', type: 'document', url: '#', size: '2.2 MB' }
    ],
    assessments: [
      { id: 'a5-1', title: 'Funding Landscape Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-04-08', maxScore: 100, attempts: 0, maxAttempts: 3, passingScore: 60 },
      { id: 'a5-2', title: 'Investment Pitch Deck', type: 'assignment', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-04-12', maxScore: 100, passingScore: 50 },
      { id: 'a5-3', title: 'Investor Analysis Essay', type: 'essay', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-04-15', maxScore: 100, passingScore: 50 },
      { id: 'a5-4', title: 'Module 5 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'locked', dueDate: '2026-04-20', maxScore: 100, attempts: 0, maxAttempts: 2, passingScore: 70, instructions: 'Complete all formative assessments and lessons to unlock this exam.' }
    ],
    discussions: [],
    evidenceRequired: true,
    evidenceUploaded: false
  },
  {
    id: 'module-6',
    number: 6,
    title: 'Business Plans, Market Analysis, and Financial Projections',
    description: 'Developing comprehensive business plans for technology ventures, conducting market analysis, and creating realistic financial projections for commercialization.',
    status: 'not-started',
    progress: 0,
    totalLessons: 11,
    completedLessons: 0,
    duration: '7 hours',
    examUnlocked: false,
    examCompleted: false,
    learningOutcomes: [
      'Develop comprehensive business plans for technology ventures',
      'Conduct market research and competitive analysis',
      'Create realistic financial projections and models',
      'Assess market size and commercialization potential',
      'Present business cases to stakeholders and investors'
    ],
    resources: [
      { id: 'r6-1', title: 'Business Plan Development Guide', type: 'pdf', url: '#', size: '4.2 MB' },
      { id: 'r6-2', title: 'Market Analysis Framework Slides', type: 'slides', url: '#', size: '6.5 MB' },
      { id: 'r6-3', title: 'Financial Modeling for Tech Ventures', type: 'video', url: '#', duration: '50 min' },
      { id: 'r6-4', title: 'Business Plan & Financial Templates', type: 'document', url: '#', size: '3.5 MB' }
    ],
    assessments: [
      { id: 'a6-1', title: 'Market Analysis Quiz', type: 'quiz', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-04-28', maxScore: 100, attempts: 0, maxAttempts: 3, passingScore: 60 },
      { id: 'a6-2', title: 'Business Plan Draft', type: 'assignment', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-05-05', maxScore: 100, passingScore: 50 },
      { id: 'a6-3', title: 'Financial Projections Essay', type: 'essay', assessmentCategory: 'formative', status: 'not-started', dueDate: '2026-05-08', maxScore: 100, passingScore: 50 },
      { id: 'a6-4', title: 'Module 6 Final Exam', type: 'exam', assessmentCategory: 'summative', status: 'locked', dueDate: '2026-05-12', maxScore: 100, attempts: 0, maxAttempts: 2, passingScore: 70, instructions: 'Complete all formative assessments and lessons to unlock this exam.' }
    ],
    discussions: [],
    evidenceRequired: true,
    evidenceUploaded: false
  }
];

// Mock Evidence Uploads
export const mockEvidenceUploads: EvidenceUpload[] = [
  {
    id: 'e1',
    moduleId: 'module-1',
    moduleName: 'Stakeholder Engagement in the TT Environment',
    fileName: 'stakeholder_mapping_exercise.pdf',
    fileType: 'pdf',
    uploadDate: '2026-01-30',
    status: 'approved',
    feedback: 'Excellent stakeholder analysis. Well documented engagement strategy.'
  },
  {
    id: 'e2',
    moduleId: 'module-2',
    moduleName: 'Professional Communication, Marketing, and Branding',
    fileName: 'technology_marketing_portfolio.pdf',
    fileType: 'pdf',
    uploadDate: '2026-02-14',
    status: 'approved',
    feedback: 'Strong marketing materials. Good use of visuals and messaging.'
  },
  {
    id: 'e3',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    fileName: 'industry_outreach_report.docx',
    fileType: 'docx',
    uploadDate: '2026-02-25',
    status: 'pending'
  }
];

// Mock Announcements
export const mockAnnouncements: Announcement[] = [
  {
    id: 'ann1',
    title: 'Welcome to Cohort 1!',
    message: 'Welcome to the Technology Transfer Professional Development programme. We are excited to have you on this learning journey.',
    date: '2026-01-15',
    type: 'success',
    isRead: true
  },
  {
    id: 'ann2',
    title: 'Module 3 Industry Workshop Scheduled',
    message: 'Join us for a live industry engagement workshop on Friday at 14:00 SAST. Guest speaker from Innovation Hub.',
    date: '2026-02-20',
    type: 'info',
    isRead: false
  },
  {
    id: 'ann3',
    title: 'Assignment Deadline Reminder',
    message: 'The Industry Partner Identification Report is due on 5 March. Please submit via the Evidence Upload section.',
    date: '2026-02-25',
    type: 'warning',
    isRead: false
  }
];

// Enhanced Mock Attendance Records
export const mockAttendance: AttendanceRecord[] = [
  { id: 'att1', date: '2026-01-20', session: 'Module 1: Stakeholder Mapping Workshop', sessionType: 'online-tutorial', type: 'online', status: 'present', duration: '2 hours', facilitator: 'Dr. Mokoena', moduleId: 'module-1', moduleName: 'Stakeholder Engagement in the TT Environment' },
  { id: 'att2', date: '2026-01-27', session: 'Module 1: Engagement Strategies Session', sessionType: 'in-person-workshop', type: 'in-person', status: 'present', duration: '3 hours', facilitator: 'Prof. Ndlovu', moduleId: 'module-1', moduleName: 'Stakeholder Engagement in the TT Environment' },
  { id: 'att3', date: '2026-02-05', session: 'Module 2: Marketing Fundamentals', sessionType: 'online-tutorial', type: 'online', status: 'present', duration: '2 hours', facilitator: 'Ms. Van Wyk', moduleId: 'module-2', moduleName: 'Professional Communication, Marketing, and Branding' },
  { id: 'att4', date: '2026-02-12', session: 'Module 2: Branding Workshop', sessionType: 'in-person-workshop', type: 'in-person', status: 'present', duration: '4 hours', facilitator: 'Dr. Pillay', moduleId: 'module-2', moduleName: 'Professional Communication, Marketing, and Branding' },
  { id: 'att5', date: '2026-02-19', session: 'Module 3: Industry Landscape Overview', sessionType: 'webinar', type: 'online', status: 'present', duration: '1.5 hours', facilitator: 'Mr. Govender', moduleId: 'module-3', moduleName: 'Industry Engagement and Matchmaking' },
  { id: 'att6', date: '2026-02-26', session: 'Module 3: Matchmaking Techniques', sessionType: 'practical-session', type: 'in-person', status: 'excused', duration: '3 hours', facilitator: 'Dr. Botha', moduleId: 'module-3', moduleName: 'Industry Engagement and Matchmaking', notes: 'Excused due to work travel. Make-up session scheduled.' }
];

// Enhanced Mock Certificates with full details
export const mockCertificates: Certificate[] = [
  {
    id: 'cert1',
    certificateNumber: 'NIPMO-TT-2026-00142',
    title: 'Module 1: Stakeholder Engagement in the TT Environment',
    programmeTitle: 'Technology Transfer Professional Development Certificate',
    learnerName: 'Thabang Jase',
    issuedDate: '2026-02-05',
    completionDate: '2026-02-01',
    status: 'issued',
    downloadUrl: '#',
    moduleId: 'module-1',
    type: 'module',
    verificationCode: 'VER-2026-SE-00142',
    digitalSignature: 'NIPMO-THENSA-DIGITAL-SIG',
    signatoryName: 'Dr. Phumuza Langa',
    signatoryTitle: 'Programme Director, THENSA-DSTI Programme'
  },
  {
    id: 'cert2',
    certificateNumber: 'NIPMO-TT-2026-00156',
    title: 'Module 2: Professional Communication, Marketing, and Branding',
    programmeTitle: 'Technology Transfer Professional Development Certificate',
    learnerName: 'Thabang Jase',
    issuedDate: '2026-02-22',
    completionDate: '2026-02-18',
    status: 'issued',
    downloadUrl: '#',
    moduleId: 'module-2',
    type: 'module',
    verificationCode: 'VER-2026-CM-00156',
    digitalSignature: 'NIPMO-THENSA-DIGITAL-SIG',
    signatoryName: 'Dr. Phumuza Langa',
    signatoryTitle: 'Programme Director, THENSA-DSTI Programme'
  },
  {
    id: 'cert3',
    certificateNumber: 'NIPMO-TT-2026-PENDING',
    title: 'Module 3: Industry Engagement and Matchmaking',
    programmeTitle: 'Technology Transfer Professional Development Certificate',
    learnerName: 'Thabang Jase',
    status: 'pending',
    moduleId: 'module-3',
    type: 'module'
  },
  {
    id: 'cert4',
    certificateNumber: 'NIPMO-TT-PROG-2026-PENDING',
    title: 'Technology Transfer Professional Development Certificate',
    programmeTitle: 'Technology Transfer Professional Development Certificate',
    learnerName: 'Thabang Jase',
    status: 'not-eligible',
    type: 'programme',
    signatoryName: 'Dr. Phumuza Langa',
    signatoryTitle: 'Programme Director, THENSA-DSTI Programme'
  }
];

// Mock Summative Exams
export const mockSummativeExams: SummativeExam[] = [
  {
    id: 'exam-1',
    moduleId: 'module-1',
    moduleName: 'Stakeholder Engagement in the TT Environment',
    title: 'Module 1 Final Examination',
    status: 'graded',
    unlockDate: '2026-02-01',
    dueDate: '2026-02-05',
    duration: '90 minutes',
    totalQuestions: 40,
    passingScore: 70,
    maxScore: 100,
    score: 90,
    attempts: 1,
    maxAttempts: 2,
    instructions: 'This is a closed-book examination. You have 90 minutes to complete 40 questions covering all topics in Module 1.'
  },
  {
    id: 'exam-2',
    moduleId: 'module-2',
    moduleName: 'Professional Communication, Marketing, and Branding',
    title: 'Module 2 Final Examination',
    status: 'graded',
    unlockDate: '2026-02-16',
    dueDate: '2026-02-20',
    duration: '90 minutes',
    totalQuestions: 45,
    passingScore: 70,
    maxScore: 100,
    score: 92,
    attempts: 1,
    maxAttempts: 2,
    instructions: 'This is a closed-book examination. You have 90 minutes to complete 45 questions covering all topics in Module 2.'
  },
  {
    id: 'exam-3',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    title: 'Module 3 Final Examination',
    status: 'locked',
    dueDate: '2026-03-12',
    duration: '90 minutes',
    totalQuestions: 40,
    passingScore: 70,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    instructions: 'Complete all module lessons and formative assessments to unlock this examination.'
  },
  {
    id: 'exam-4',
    moduleId: 'module-4',
    moduleName: 'Business Law, Negotiations, and Deal Structuring',
    title: 'Module 4 Final Examination',
    status: 'locked',
    dueDate: '2026-03-30',
    duration: '120 minutes',
    totalQuestions: 50,
    passingScore: 70,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    instructions: 'Complete all module lessons and formative assessments to unlock this examination.'
  },
  {
    id: 'exam-5',
    moduleId: 'module-5',
    moduleName: 'Funding Sources and Investor Requirements',
    title: 'Module 5 Final Examination',
    status: 'locked',
    dueDate: '2026-04-20',
    duration: '90 minutes',
    totalQuestions: 40,
    passingScore: 70,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    instructions: 'Complete all module lessons and formative assessments to unlock this examination.'
  },
  {
    id: 'exam-6',
    moduleId: 'module-6',
    moduleName: 'Business Plans, Market Analysis, and Financial Projections',
    title: 'Module 6 Final Examination',
    status: 'locked',
    dueDate: '2026-05-12',
    duration: '120 minutes',
    totalQuestions: 50,
    passingScore: 70,
    maxScore: 100,
    attempts: 0,
    maxAttempts: 2,
    instructions: 'Complete all module lessons and formative assessments to unlock this examination.'
  }
];

// Mock Attendance Uploads (for admin)
export const mockAttendanceUploads: AttendanceUpload[] = [
  {
    id: 'upload-1',
    fileName: 'Module1_Workshop_Attendance_20Jan2026.xlsx',
    uploadDate: '2026-01-21',
    sessionDate: '2026-01-20',
    sessionType: 'online',
    sessionName: 'Module 1: Stakeholder Mapping Workshop',
    uploadedBy: 'Admin User',
    learnersCount: 24,
    status: 'processed'
  },
  {
    id: 'upload-2',
    fileName: 'Module1_InPerson_Attendance_27Jan2026.xlsx',
    uploadDate: '2026-01-28',
    sessionDate: '2026-01-27',
    sessionType: 'in-person',
    sessionName: 'Module 1: Engagement Strategies Session',
    uploadedBy: 'Admin User',
    learnersCount: 22,
    status: 'processed'
  },
  {
    id: 'upload-3',
    fileName: 'Module2_Workshop_Attendance_12Feb2026.xlsx',
    uploadDate: '2026-02-13',
    sessionDate: '2026-02-12',
    sessionType: 'in-person',
    sessionName: 'Module 2: Branding Workshop',
    uploadedBy: 'Admin User',
    learnersCount: 25,
    status: 'processed'
  }
];

// Mock Upcoming Deadlines
export const mockDeadlines: UpcomingDeadline[] = [
  {
    id: 'dl1',
    title: 'Partner Identification Assignment',
    type: 'assignment',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    dueDate: '2026-03-05',
    daysRemaining: 9
  },
  {
    id: 'dl2',
    title: 'Matchmaking Strategy Essay',
    type: 'assignment',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    dueDate: '2026-03-08',
    daysRemaining: 12
  },
  {
    id: 'dl3',
    title: 'Module 3 Evidence Upload',
    type: 'evidence',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    dueDate: '2026-03-10',
    daysRemaining: 14
  },
  {
    id: 'dl4',
    title: 'Module 3 Final Exam',
    type: 'exam',
    moduleId: 'module-3',
    moduleName: 'Industry Engagement and Matchmaking',
    dueDate: '2026-03-12',
    daysRemaining: 16
  }
];

// Helper functions
export function calculateOverallProgress(modules: LearnerModule[]): number {
  const totalProgress = modules.reduce((acc, m) => acc + m.progress, 0);
  return Math.round(totalProgress / modules.length);
}

export function getModulesByStatus(modules: LearnerModule[], status: LearnerModule['status']): LearnerModule[] {
  return modules.filter(m => m.status === status);
}

export function getPendingEvidenceCount(modules: LearnerModule[]): number {
  return modules.filter(m => m.evidenceRequired && !m.evidenceUploaded).length;
}

export function getUnreadAnnouncementsCount(announcements: Announcement[]): number {
  return announcements.filter(a => !a.isRead).length;
}

export function getFormativeAssessments(modules: LearnerModule[]): ModuleAssessment[] {
  return modules.flatMap(m => m.assessments.filter(a => a.assessmentCategory === 'formative'));
}

export function getSummativeAssessments(modules: LearnerModule[]): ModuleAssessment[] {
  return modules.flatMap(m => m.assessments.filter(a => a.assessmentCategory === 'summative'));
}

export function getCompletedExamsCount(exams: SummativeExam[]): number {
  return exams.filter(e => e.status === 'graded').length;
}

export function getAttendanceRate(attendance: AttendanceRecord[]): number {
  const present = attendance.filter(a => a.status === 'present').length;
  return Math.round((present / attendance.length) * 100);
}
