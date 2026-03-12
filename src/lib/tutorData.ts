// Tutor Dashboard Data Types and Mock Data

export interface TutorProfile {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  institution: string;
  department: string;
  specialization: string;
  qualification: string;
  avatarInitials: string;
  role: 'tutor' | 'senior-tutor' | 'lead-facilitator';
  assignedModules: string[];
  assignedCohorts: ('Cohort 1' | 'Cohort 2')[];
  joinedDate: string;
}

export interface StudentOverview {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  institution: string;
  designation: string;
  cohort: 'Cohort 1' | 'Cohort 2';
  enrollmentDate: string;
  avatarInitials: string;
  overallProgress: number;
  completedModules: number;
  totalModules: number;
  pendingEvidence: number;
  attendanceRate: number;
  lastActive: string;
  status: 'active' | 'inactive' | 'at-risk' | 'completed';
}

export interface EvidenceSubmission {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  moduleId: string;
  moduleName: string;
  moduleNumber: number;
  fileName: string;
  fileType: string;
  fileSize: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected' | 'resubmit-requested';
  feedback?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface AssessmentSubmission {
  id: string;
  studentId: string;
  studentName: string;
  assessmentId: string;
  assessmentTitle: string;
  assessmentType: 'quiz' | 'assignment' | 'essay' | 'exam';
  moduleId: string;
  moduleName: string;
  submittedAt: string;
  status: 'pending' | 'graded' | 'returned';
  score?: number;
  maxScore: number;
  feedback?: string;
  gradedBy?: string;
  gradedAt?: string;
}

export interface TutorSession {
  id: string;
  title: string;
  moduleId: string;
  moduleName: string;
  date: string;
  startTime: string;
  endTime: string;
  sessionType: 'online' | 'in-person';
  venue?: string;
  onlineLink?: string;
  registeredCount: number;
  attendedCount: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface TutorActivity {
  id: string;
  type: 'evidence_review' | 'assessment_graded' | 'attendance_recorded' | 'message_sent' | 'session_created' | 'student_completed';
  description: string;
  timestamp: string;
  relatedId?: string;
  studentName?: string;
}

export interface TutorMessage {
  id: string;
  fromId: string;
  fromName: string;
  toId: string;
  toName: string;
  subject: string;
  message: string;
  sentAt: string;
  isRead: boolean;
  type: 'direct' | 'announcement';
}

// Mock Tutor Profile - Phumuza Langa
export const mockTutorProfile: TutorProfile = {
  id: 'tutor-1',
  fullName: 'Phumuza Langa',
  email: 'phumuza@nipmo.org.za',
  contactNumber: '+27 83 456 7890',
  institution: 'DSTI-THENSA',
  department: 'Nursing Education',
  specialization: 'Technology Transfer & Innovation Management',
  qualification: 'PhD Nursing Science, MBA',
  avatarInitials: 'PL',
  role: 'lead-facilitator',
  assignedModules: ['mod-1', 'mod-2', 'mod-3', 'mod-4', 'mod-5'],
  assignedCohorts: ['Cohort 1', 'Cohort 2'],
  joinedDate: '2024-01-15'
};

// Mock Students
export const mockStudents: StudentOverview[] = [
  {
    id: 'student-1',
    fullName: 'Thandiwe Nkosi',
    email: 'thandiwe.nkosi@hospital.co.za',
    contactNumber: '+27 82 111 2233',
    institution: 'Groote Schuur Hospital',
    designation: 'Senior Nurse',
    cohort: 'Cohort 1',
    enrollmentDate: '2025-08-15',
    avatarInitials: 'TN',
    overallProgress: 78,
    completedModules: 3,
    totalModules: 5,
    pendingEvidence: 1,
    attendanceRate: 92,
    lastActive: '2026-01-12',
    status: 'active'
  },
  {
    id: 'student-2',
    fullName: 'Sipho Dlamini',
    email: 'sipho.dlamini@clinic.co.za',
    contactNumber: '+27 82 222 3344',
    institution: 'Johannesburg General Hospital',
    designation: 'Nursing Manager',
    cohort: 'Cohort 1',
    enrollmentDate: '2025-08-15',
    avatarInitials: 'SD',
    overallProgress: 45,
    completedModules: 2,
    totalModules: 5,
    pendingEvidence: 2,
    attendanceRate: 75,
    lastActive: '2026-01-10',
    status: 'at-risk'
  },
  {
    id: 'student-3',
    fullName: 'Nomvula Mbeki',
    email: 'nomvula.mbeki@health.gov.za',
    contactNumber: '+27 82 333 4455',
    institution: 'Chris Hani Baragwanath Hospital',
    designation: 'Clinical Nurse Practitioner',
    cohort: 'Cohort 1',
    enrollmentDate: '2025-08-15',
    avatarInitials: 'NM',
    overallProgress: 100,
    completedModules: 5,
    totalModules: 5,
    pendingEvidence: 0,
    attendanceRate: 100,
    lastActive: '2026-01-12',
    status: 'completed'
  },
  {
    id: 'student-4',
    fullName: 'Bongani Zulu',
    email: 'bongani.zulu@medicare.co.za',
    contactNumber: '+27 82 444 5566',
    institution: 'Steve Biko Academic Hospital',
    designation: 'Ward Sister',
    cohort: 'Cohort 2',
    enrollmentDate: '2025-10-01',
    avatarInitials: 'BZ',
    overallProgress: 35,
    completedModules: 1,
    totalModules: 5,
    pendingEvidence: 1,
    attendanceRate: 88,
    lastActive: '2026-01-11',
    status: 'active'
  },
  {
    id: 'student-5',
    fullName: 'Lindiwe Mthembu',
    email: 'lindiwe.mthembu@nursing.co.za',
    contactNumber: '+27 82 555 6677',
    institution: 'Tygerberg Hospital',
    designation: 'Staff Nurse',
    cohort: 'Cohort 2',
    enrollmentDate: '2025-10-01',
    avatarInitials: 'LM',
    overallProgress: 55,
    completedModules: 2,
    totalModules: 5,
    pendingEvidence: 0,
    attendanceRate: 95,
    lastActive: '2026-01-12',
    status: 'active'
  },
  {
    id: 'student-6',
    fullName: 'Thabo Molefe',
    email: 'thabo.molefe@hospital.co.za',
    contactNumber: '+27 82 666 7788',
    institution: 'Nelson Mandela Academic Hospital',
    designation: 'Charge Nurse',
    cohort: 'Cohort 2',
    enrollmentDate: '2025-10-01',
    avatarInitials: 'TM',
    overallProgress: 20,
    completedModules: 1,
    totalModules: 5,
    pendingEvidence: 0,
    attendanceRate: 60,
    lastActive: '2026-01-05',
    status: 'at-risk'
  },
  {
    id: 'student-7',
    fullName: 'Zanele Khumalo',
    email: 'zanele.khumalo@care.co.za',
    contactNumber: '+27 82 777 8899',
    institution: 'Addington Hospital',
    designation: 'Nursing Sister',
    cohort: 'Cohort 1',
    enrollmentDate: '2025-08-15',
    avatarInitials: 'ZK',
    overallProgress: 90,
    completedModules: 4,
    totalModules: 5,
    pendingEvidence: 1,
    attendanceRate: 98,
    lastActive: '2026-01-12',
    status: 'active'
  },
  {
    id: 'student-8',
    fullName: 'Mandla Ndlovu',
    email: 'mandla.ndlovu@health.co.za',
    contactNumber: '+27 82 888 9900',
    institution: 'King Edward VIII Hospital',
    designation: 'Senior Staff Nurse',
    cohort: 'Cohort 1',
    enrollmentDate: '2025-08-15',
    avatarInitials: 'MN',
    overallProgress: 65,
    completedModules: 3,
    totalModules: 5,
    pendingEvidence: 1,
    attendanceRate: 85,
    lastActive: '2026-01-11',
    status: 'active'
  }
];

// Mock Evidence Submissions
export const mockEvidenceSubmissions: EvidenceSubmission[] = [
  {
    id: 'evidence-1',
    studentId: 'student-1',
    studentName: 'Thandiwe Nkosi',
    studentEmail: 'thandiwe.nkosi@hospital.co.za',
    moduleId: 'mod-4',
    moduleName: 'Innovation Implementation',
    moduleNumber: 4,
    fileName: 'Innovation_Portfolio_TNkosi.pdf',
    fileType: 'pdf',
    fileSize: '2.4 MB',
    submittedAt: '2026-01-10T14:30:00',
    status: 'pending'
  },
  {
    id: 'evidence-2',
    studentId: 'student-2',
    studentName: 'Sipho Dlamini',
    studentEmail: 'sipho.dlamini@clinic.co.za',
    moduleId: 'mod-2',
    moduleName: 'IP Management Fundamentals',
    moduleNumber: 2,
    fileName: 'IP_Case_Study_SDlamini.docx',
    fileType: 'docx',
    fileSize: '1.8 MB',
    submittedAt: '2026-01-09T09:15:00',
    status: 'pending'
  },
  {
    id: 'evidence-3',
    studentId: 'student-2',
    studentName: 'Sipho Dlamini',
    studentEmail: 'sipho.dlamini@clinic.co.za',
    moduleId: 'mod-3',
    moduleName: 'Technology Commercialization',
    moduleNumber: 3,
    fileName: 'Commercialization_Plan_SDlamini.pdf',
    fileType: 'pdf',
    fileSize: '3.1 MB',
    submittedAt: '2026-01-08T16:45:00',
    status: 'pending'
  },
  {
    id: 'evidence-4',
    studentId: 'student-4',
    studentName: 'Bongani Zulu',
    studentEmail: 'bongani.zulu@medicare.co.za',
    moduleId: 'mod-1',
    moduleName: 'Introduction to Technology Transfer',
    moduleNumber: 1,
    fileName: 'TT_Reflection_BZulu.pdf',
    fileType: 'pdf',
    fileSize: '1.2 MB',
    submittedAt: '2026-01-11T11:00:00',
    status: 'pending'
  },
  {
    id: 'evidence-5',
    studentId: 'student-7',
    studentName: 'Zanele Khumalo',
    studentEmail: 'zanele.khumalo@care.co.za',
    moduleId: 'mod-5',
    moduleName: 'Strategic Partnerships',
    moduleNumber: 5,
    fileName: 'Partnership_Analysis_ZKhumalo.pdf',
    fileType: 'pdf',
    fileSize: '2.8 MB',
    submittedAt: '2026-01-12T08:30:00',
    status: 'pending'
  },
  {
    id: 'evidence-6',
    studentId: 'student-8',
    studentName: 'Mandla Ndlovu',
    studentEmail: 'mandla.ndlovu@health.co.za',
    moduleId: 'mod-4',
    moduleName: 'Innovation Implementation',
    moduleNumber: 4,
    fileName: 'Implementation_Report_MNdlovu.pdf',
    fileType: 'pdf',
    fileSize: '4.2 MB',
    submittedAt: '2026-01-07T13:20:00',
    status: 'pending'
  },
  {
    id: 'evidence-7',
    studentId: 'student-3',
    studentName: 'Nomvula Mbeki',
    studentEmail: 'nomvula.mbeki@health.gov.za',
    moduleId: 'mod-5',
    moduleName: 'Strategic Partnerships',
    moduleNumber: 5,
    fileName: 'Final_Portfolio_NMbeki.pdf',
    fileType: 'pdf',
    fileSize: '5.6 MB',
    submittedAt: '2026-01-05T10:00:00',
    status: 'approved',
    feedback: 'Excellent work! Comprehensive portfolio demonstrating deep understanding.',
    reviewedBy: 'Phumuza Langa',
    reviewedAt: '2026-01-06T14:30:00'
  }
];

// Mock Assessment Submissions
export const mockAssessmentSubmissions: AssessmentSubmission[] = [
  {
    id: 'assess-sub-1',
    studentId: 'student-1',
    studentName: 'Thandiwe Nkosi',
    assessmentId: 'assess-4-1',
    assessmentTitle: 'Innovation Implementation Essay',
    assessmentType: 'essay',
    moduleId: 'mod-4',
    moduleName: 'Innovation Implementation',
    submittedAt: '2026-01-10T16:00:00',
    status: 'pending',
    maxScore: 100
  },
  {
    id: 'assess-sub-2',
    studentId: 'student-2',
    studentName: 'Sipho Dlamini',
    assessmentId: 'assess-2-2',
    assessmentTitle: 'IP Case Study Analysis',
    assessmentType: 'assignment',
    moduleId: 'mod-2',
    moduleName: 'IP Management Fundamentals',
    submittedAt: '2026-01-09T11:30:00',
    status: 'pending',
    maxScore: 50
  },
  {
    id: 'assess-sub-3',
    studentId: 'student-4',
    studentName: 'Bongani Zulu',
    assessmentId: 'assess-1-1',
    assessmentTitle: 'Technology Transfer Basics Quiz',
    assessmentType: 'quiz',
    moduleId: 'mod-1',
    moduleName: 'Introduction to Technology Transfer',
    submittedAt: '2026-01-11T14:00:00',
    status: 'graded',
    score: 85,
    maxScore: 100,
    feedback: 'Good understanding of core concepts.',
    gradedBy: 'Phumuza Langa',
    gradedAt: '2026-01-11T16:00:00'
  },
  {
    id: 'assess-sub-4',
    studentId: 'student-7',
    studentName: 'Zanele Khumalo',
    assessmentId: 'assess-5-1',
    assessmentTitle: 'Strategic Partnership Proposal',
    assessmentType: 'assignment',
    moduleId: 'mod-5',
    moduleName: 'Strategic Partnerships',
    submittedAt: '2026-01-12T10:00:00',
    status: 'pending',
    maxScore: 100
  }
];

// Mock Tutor Sessions
export const mockTutorSessions: TutorSession[] = [
  {
    id: 'session-1',
    title: 'Module 3 - Live Q&A Session',
    moduleId: 'mod-3',
    moduleName: 'Technology Commercialization',
    date: '2026-01-12',
    startTime: '14:00',
    endTime: '15:30',
    sessionType: 'online',
    onlineLink: 'https://zoom.us/j/123456789',
    registeredCount: 12,
    attendedCount: 0,
    status: 'upcoming'
  },
  {
    id: 'session-2',
    title: 'Practical Workshop - IP Documentation',
    moduleId: 'mod-2',
    moduleName: 'IP Management Fundamentals',
    date: '2026-01-14',
    startTime: '09:00',
    endTime: '12:00',
    sessionType: 'in-person',
    venue: 'Training Room A, NIPMO Campus',
    registeredCount: 8,
    attendedCount: 0,
    status: 'upcoming'
  },
  {
    id: 'session-3',
    title: 'Module 4 - Implementation Strategies',
    moduleId: 'mod-4',
    moduleName: 'Innovation Implementation',
    date: '2026-01-15',
    startTime: '10:00',
    endTime: '11:30',
    sessionType: 'online',
    onlineLink: 'https://teams.microsoft.com/meet/123',
    registeredCount: 15,
    attendedCount: 0,
    status: 'upcoming'
  },
  {
    id: 'session-4',
    title: 'Introduction Session - Cohort 2',
    moduleId: 'mod-1',
    moduleName: 'Introduction to Technology Transfer',
    date: '2026-01-10',
    startTime: '09:00',
    endTime: '11:00',
    sessionType: 'online',
    onlineLink: 'https://zoom.us/j/987654321',
    registeredCount: 8,
    attendedCount: 7,
    status: 'completed'
  }
];

// Mock Activities
export const mockTutorActivities: TutorActivity[] = [
  {
    id: 'activity-1',
    type: 'evidence_review',
    description: 'Approved evidence submission for Module 5',
    timestamp: '2026-01-12T08:45:00',
    studentName: 'Nomvula Mbeki'
  },
  {
    id: 'activity-2',
    type: 'assessment_graded',
    description: 'Graded Technology Transfer Basics Quiz',
    timestamp: '2026-01-11T16:00:00',
    studentName: 'Bongani Zulu'
  },
  {
    id: 'activity-3',
    type: 'session_created',
    description: 'Created new session: Module 3 - Live Q&A Session',
    timestamp: '2026-01-11T10:30:00'
  },
  {
    id: 'activity-4',
    type: 'attendance_recorded',
    description: 'Recorded attendance for Introduction Session',
    timestamp: '2026-01-10T11:15:00'
  },
  {
    id: 'activity-5',
    type: 'student_completed',
    description: 'Completed all programme requirements',
    timestamp: '2026-01-09T14:00:00',
    studentName: 'Nomvula Mbeki'
  }
];

// Mock Messages
export const mockTutorMessages: TutorMessage[] = [
  {
    id: 'msg-1',
    fromId: 'student-1',
    fromName: 'Thandiwe Nkosi',
    toId: 'tutor-1',
    toName: 'Phumuza Langa',
    subject: 'Question about Module 4 Assignment',
    message: 'Good day, I have a question regarding the innovation implementation assignment.',
    sentAt: '2026-01-12T09:30:00',
    isRead: false,
    type: 'direct'
  },
  {
    id: 'msg-2',
    fromId: 'student-6',
    fromName: 'Thabo Molefe',
    toId: 'tutor-1',
    toName: 'Phumuza Langa',
    subject: 'Request for Extension',
    message: 'Dear Tutor, I am experiencing some difficulties with the current module.',
    sentAt: '2026-01-11T14:45:00',
    isRead: false,
    type: 'direct'
  },
  {
    id: 'msg-3',
    fromId: 'student-5',
    fromName: 'Lindiwe Mthembu',
    toId: 'tutor-1',
    toName: 'Phumuza Langa',
    subject: 'Thank you for the feedback',
    message: 'Thank you for the detailed feedback on my IP portfolio.',
    sentAt: '2026-01-10T16:20:00',
    isRead: true,
    type: 'direct'
  }
];

// Helper Functions
export function getTutorStats(students: StudentOverview[], evidence: EvidenceSubmission[], assessments: AssessmentSubmission[]) {
  const totalStudents = students.length;
  const activeStudents = students.filter(s => s.status === 'active').length;
  const atRiskStudents = students.filter(s => s.status === 'at-risk').length;
  const completedStudents = students.filter(s => s.status === 'completed').length;
  const pendingEvidence = evidence.filter(e => e.status === 'pending').length;
  const pendingAssessments = assessments.filter(a => a.status === 'pending').length;
  const avgProgress = Math.round(students.reduce((acc, s) => acc + s.overallProgress, 0) / totalStudents);
  const avgAttendance = Math.round(students.reduce((acc, s) => acc + s.attendanceRate, 0) / totalStudents);

  return {
    totalStudents,
    activeStudents,
    atRiskStudents,
    completedStudents,
    pendingEvidence,
    pendingAssessments,
    avgProgress,
    avgAttendance
  };
}

export function getStudentsByCohort(students: StudentOverview[], cohort: 'Cohort 1' | 'Cohort 2') {
  return students.filter(s => s.cohort === cohort);
}

export function getUpcomingSessions(sessions: TutorSession[]) {
  const today = '2026-01-12';
  return sessions.filter(s => s.date >= today && s.status !== 'completed').sort((a, b) => a.date.localeCompare(b.date));
}

export function formatDateTime(dateTimeString: string) {
  return new Date(dateTimeString).toLocaleString('en-ZA', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
