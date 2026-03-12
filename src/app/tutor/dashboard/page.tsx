'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  FileCheck,
  ClipboardList,
  Calendar,
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  ArrowRight,
  Monitor,
  MapPin,
  MessageSquare,
  Award,
  Activity,
  Bell,
  ChevronRight,
  UserCheck,
  FileText,
  Mail
} from 'lucide-react';
import {
  mockTutorProfile,
  mockStudents,
  mockEvidenceSubmissions,
  mockAssessmentSubmissions,
  mockTutorSessions,
  mockTutorActivities,
  mockTutorMessages,
  getTutorStats,
  getUpcomingSessions,
  formatDateTime
} from '@/lib/tutorData';

export default function TutorDashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    const userRole = localStorage.getItem('userRole');
    if (authStatus === 'true' && userRole === 'tutor') {
      setIsAuthenticated(true);
      setIsLoading(false);
    } else if (authStatus === 'true') {
      // Redirect student to student dashboard
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fbfb]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#a6b836] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#9a9da0]">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const stats = getTutorStats(mockStudents, mockEvidenceSubmissions, mockAssessmentSubmissions);
  const upcomingSessions = getUpcomingSessions(mockTutorSessions);
  const todaySessions = mockTutorSessions.filter(s => s.date === '2026-01-12');
  const pendingEvidence = mockEvidenceSubmissions.filter(e => e.status === 'pending');
  const pendingAssessments = mockAssessmentSubmissions.filter(a => a.status === 'pending');
  const unreadMessages = mockTutorMessages.filter(m => !m.isRead).length;

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'evidence_review': return <FileCheck className="text-green-600" size={16} />;
      case 'assessment_graded': return <ClipboardList className="text-purple-600" size={16} />;
      case 'attendance_recorded': return <UserCheck className="text-blue-600" size={16} />;
      case 'message_sent': return <Mail className="text-orange-600" size={16} />;
      case 'session_created': return <Calendar className="text-[#53b7aa]" size={16} />;
      case 'student_completed': return <Award className="text-[#a6b836]" size={16} />;
      default: return <Activity className="text-gray-600" size={16} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">
                  Welcome back, {mockTutorProfile.fullName.split(' ')[0]}!
                </h1>
                <p className="text-[#9a9da0] mt-1">
                  {mockTutorProfile.specialization}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/tutor/messages" className="relative p-2 hover:bg-[#f8fbfb] rounded-lg transition-colors">
                  <Bell size={20} className="text-[#404541]" />
                  {unreadMessages > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </Link>
                <div className="w-10 h-10 bg-[#a6b836] text-white rounded-full flex items-center justify-center font-semibold">
                  {mockTutorProfile.avatarInitials}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Total Students</p>
                <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                  <Users className="text-[#53b7aa]" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-[#404541]">{stats.totalStudents}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-green-600">{stats.activeStudents} active</span>
                <span className="text-xs text-[#9a9da0]">|</span>
                <span className="text-xs text-orange-600">{stats.atRiskStudents} at-risk</span>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Pending Reviews</p>
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <FileCheck className="text-orange-600" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-orange-600">{stats.pendingEvidence}</p>
              <p className="text-xs text-[#9a9da0] mt-1">evidence submissions</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Pending Grading</p>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ClipboardList className="text-purple-600" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-purple-600">{stats.pendingAssessments}</p>
              <p className="text-xs text-[#9a9da0] mt-1">assessments to grade</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Avg. Progress</p>
                <div className="w-10 h-10 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-[#a6b836]" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-[#a6b836]">{stats.avgProgress}%</p>
              <Progress value={stats.avgProgress} className="h-2 mt-2" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Today's Sessions */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
                <div className="p-4 border-b border-[#e5e8e8] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#404541] flex items-center gap-2">
                    <Calendar className="text-[#53b7aa]" size={20} />
                    Today's Sessions
                  </h2>
                  <Link href="/tutor/calendar">
                    <Button variant="ghost" size="sm" className="text-[#53b7aa] hover:text-[#53b7aa]/80">
                      View Calendar <ChevronRight size={16} />
                    </Button>
                  </Link>
                </div>
                <div className="p-4">
                  {todaySessions.length > 0 ? (
                    <div className="space-y-3">
                      {todaySessions.map((session) => (
                        <div
                          key={session.id}
                          className="p-4 bg-[#f8fbfb] rounded-lg border border-[#e5e8e8]"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-3">
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                session.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                              }`}>
                                {session.sessionType === 'online' ? (
                                  <Monitor className="text-blue-600" size={20} />
                                ) : (
                                  <MapPin className="text-purple-600" size={20} />
                                )}
                              </div>
                              <div>
                                <h3 className="font-medium text-[#404541]">{session.title}</h3>
                                <p className="text-sm text-[#9a9da0]">{session.moduleName}</p>
                                <div className="flex items-center gap-3 mt-2 text-sm text-[#5a5d5b]">
                                  <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {session.startTime} - {session.endTime}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Users size={14} />
                                    {session.registeredCount} registered
                                  </span>
                                </div>
                              </div>
                            </div>
                            <Badge className={
                              session.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                              session.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                              'bg-gray-100 text-gray-700'
                            }>
                              {session.status}
                            </Badge>
                          </div>
                          {session.sessionType === 'online' && session.onlineLink && (
                            <div className="mt-3 pt-3 border-t border-[#e5e8e8]">
                              <Button 
                                size="sm" 
                                className="bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white"
                                onClick={() => window.open(session.onlineLink, '_blank')}
                              >
                                Join Session <ArrowRight size={14} className="ml-1" />
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Calendar className="mx-auto text-[#9a9da0] mb-3" size={40} />
                      <p className="text-[#5a5d5b] font-medium">No sessions scheduled for today</p>
                      <p className="text-sm text-[#9a9da0] mt-1">Your next session is on {upcomingSessions[0]?.date || 'TBD'}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Pending Evidence Reviews */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden mt-6">
                <div className="p-4 border-b border-[#e5e8e8] flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#404541] flex items-center gap-2">
                    <FileCheck className="text-orange-600" size={20} />
                    Pending Evidence Reviews
                    <Badge className="bg-orange-100 text-orange-700 ml-2">{pendingEvidence.length}</Badge>
                  </h2>
                  <Link href="/tutor/evidence">
                    <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700">
                      View All <ChevronRight size={16} />
                    </Button>
                  </Link>
                </div>
                <div className="divide-y divide-[#e5e8e8]">
                  {pendingEvidence.slice(0, 4).map((evidence) => (
                    <div key={evidence.id} className="p-4 hover:bg-[#f8fbfb] transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                            <FileText className="text-orange-600" size={18} />
                          </div>
                          <div>
                            <p className="font-medium text-[#404541]">{evidence.studentName}</p>
                            <p className="text-sm text-[#9a9da0]">Module {evidence.moduleNumber}: {evidence.moduleName}</p>
                            <p className="text-xs text-[#9a9da0] mt-1">{evidence.fileName}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-[#9a9da0]">{formatDateTime(evidence.submittedAt)}</p>
                          <Link href="/tutor/evidence">
                            <Button size="sm" variant="outline" className="mt-2 text-xs">
                              Review
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* At-Risk Students Alert */}
              {stats.atRiskStudents > 0 && (
                <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertTriangle className="text-orange-600" size={24} />
                    <h3 className="font-semibold text-orange-800">At-Risk Students</h3>
                  </div>
                  <p className="text-sm text-orange-700 mb-3">
                    {stats.atRiskStudents} student(s) require attention due to low progress or attendance.
                  </p>
                  <Link href="/tutor/students?filter=at-risk">
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white w-full">
                      View At-Risk Students
                    </Button>
                  </Link>
                </div>
              )}

              {/* Cohort Overview */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
                <h3 className="font-semibold text-[#404541] mb-4">Cohort Overview</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#5a5d5b]">Cohort 1</span>
                      <span className="text-sm font-medium text-[#404541]">
                        {mockStudents.filter(s => s.cohort === 'Cohort 1').length} students
                      </span>
                    </div>
                    <Progress 
                      value={Math.round(mockStudents.filter(s => s.cohort === 'Cohort 1').reduce((acc, s) => acc + s.overallProgress, 0) / mockStudents.filter(s => s.cohort === 'Cohort 1').length)} 
                      className="h-2" 
                    />
                    <p className="text-xs text-[#9a9da0] mt-1">
                      Avg. Progress: {Math.round(mockStudents.filter(s => s.cohort === 'Cohort 1').reduce((acc, s) => acc + s.overallProgress, 0) / mockStudents.filter(s => s.cohort === 'Cohort 1').length)}%
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-[#5a5d5b]">Cohort 2</span>
                      <span className="text-sm font-medium text-[#404541]">
                        {mockStudents.filter(s => s.cohort === 'Cohort 2').length} students
                      </span>
                    </div>
                    <Progress 
                      value={Math.round(mockStudents.filter(s => s.cohort === 'Cohort 2').reduce((acc, s) => acc + s.overallProgress, 0) / mockStudents.filter(s => s.cohort === 'Cohort 2').length)} 
                      className="h-2" 
                    />
                    <p className="text-xs text-[#9a9da0] mt-1">
                      Avg. Progress: {Math.round(mockStudents.filter(s => s.cohort === 'Cohort 2').reduce((acc, s) => acc + s.overallProgress, 0) / mockStudents.filter(s => s.cohort === 'Cohort 2').length)}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
                <div className="p-4 border-b border-[#e5e8e8]">
                  <h3 className="font-semibold text-[#404541] flex items-center gap-2">
                    <Activity className="text-[#53b7aa]" size={18} />
                    Recent Activity
                  </h3>
                </div>
                <div className="divide-y divide-[#e5e8e8]">
                  {mockTutorActivities.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="p-3 hover:bg-[#f8fbfb]">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-[#f8fbfb] rounded-full flex items-center justify-center mt-0.5">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#404541]">{activity.description}</p>
                          {activity.studentName && (
                            <p className="text-xs text-[#53b7aa]">{activity.studentName}</p>
                          )}
                          <p className="text-xs text-[#9a9da0] mt-1">
                            {formatDateTime(activity.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
                <h3 className="font-semibold text-[#404541] mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/tutor/evidence">
                    <Button variant="outline" className="w-full h-auto py-3 flex flex-col items-center gap-2 border-[#e5e8e8] hover:bg-[#f8fbfb]">
                      <FileCheck className="text-orange-600" size={20} />
                      <span className="text-xs">Review Evidence</span>
                    </Button>
                  </Link>
                  <Link href="/tutor/assessments">
                    <Button variant="outline" className="w-full h-auto py-3 flex flex-col items-center gap-2 border-[#e5e8e8] hover:bg-[#f8fbfb]">
                      <ClipboardList className="text-purple-600" size={20} />
                      <span className="text-xs">Grade Work</span>
                    </Button>
                  </Link>
                  <Link href="/tutor/calendar">
                    <Button variant="outline" className="w-full h-auto py-3 flex flex-col items-center gap-2 border-[#e5e8e8] hover:bg-[#f8fbfb]">
                      <Calendar className="text-[#53b7aa]" size={20} />
                      <span className="text-xs">Schedule Session</span>
                    </Button>
                  </Link>
                  <Link href="/tutor/messages">
                    <Button variant="outline" className="w-full h-auto py-3 flex flex-col items-center gap-2 border-[#e5e8e8] hover:bg-[#f8fbfb] relative">
                      <MessageSquare className="text-blue-600" size={20} />
                      <span className="text-xs">Messages</span>
                      {unreadMessages > 0 && (
                        <span className="absolute top-2 right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                          {unreadMessages}
                        </span>
                      )}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
