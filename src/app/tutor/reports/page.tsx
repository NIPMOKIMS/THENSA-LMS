'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  BarChart3,
  TrendingUp,
  Users,
  Award,
  CheckCircle,
  Clock,
  FileCheck,
  Download,
  Calendar,
  BookOpen,
  AlertTriangle
} from 'lucide-react';
import { mockStudents, mockEvidenceSubmissions, mockAssessmentSubmissions, mockTutorSessions, getTutorStats } from '@/lib/tutorData';

export default function TutorReportsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    const userRole = localStorage.getItem('userRole');
    if (authStatus === 'true' && userRole === 'tutor') {
      setIsAuthenticated(true);
    } else {
      router.push('/login');
    }
  }, [router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fbfb]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#a6b836] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#9a9da0]">Loading...</p>
        </div>
      </div>
    );
  }

  const stats = getTutorStats(mockStudents, mockEvidenceSubmissions, mockAssessmentSubmissions);
  
  // Calculate module completion rates
  const moduleCompletionData = [
    { module: 'Module 1', completed: 7, total: 8, rate: 87 },
    { module: 'Module 2', completed: 6, total: 8, rate: 75 },
    { module: 'Module 3', completed: 4, total: 8, rate: 50 },
    { module: 'Module 4', completed: 3, total: 8, rate: 38 },
    { module: 'Module 5', completed: 2, total: 8, rate: 25 }
  ];

  // Cohort comparison
  const cohort1Students = mockStudents.filter(s => s.cohort === 'Cohort 1');
  const cohort2Students = mockStudents.filter(s => s.cohort === 'Cohort 2');
  const cohort1Avg = Math.round(cohort1Students.reduce((acc, s) => acc + s.overallProgress, 0) / cohort1Students.length);
  const cohort2Avg = Math.round(cohort2Students.reduce((acc, s) => acc + s.overallProgress, 0) / cohort2Students.length);
  const cohort1Attendance = Math.round(cohort1Students.reduce((acc, s) => acc + s.attendanceRate, 0) / cohort1Students.length);
  const cohort2Attendance = Math.round(cohort2Students.reduce((acc, s) => acc + s.attendanceRate, 0) / cohort2Students.length);

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Reports & Analytics</h1>
                <p className="text-[#9a9da0] mt-1">Programme performance and student analytics</p>
              </div>
              <Button className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                <Download size={16} className="mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Overview Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Total Enrolled</p>
                <Users className="text-[#53b7aa]" size={20} />
              </div>
              <p className="text-3xl font-bold text-[#404541]">{stats.totalStudents}</p>
              <p className="text-xs text-green-600 mt-1">+2 this month</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Avg. Progress</p>
                <TrendingUp className="text-[#a6b836]" size={20} />
              </div>
              <p className="text-3xl font-bold text-[#a6b836]">{stats.avgProgress}%</p>
              <Progress value={stats.avgProgress} className="h-2 mt-2" />
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Avg. Attendance</p>
                <Calendar className="text-[#53b7aa]" size={20} />
              </div>
              <p className="text-3xl font-bold text-[#53b7aa]">{stats.avgAttendance}%</p>
              <Progress value={stats.avgAttendance} className="h-2 mt-2" />
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Completed</p>
                <Award className="text-purple-600" size={20} />
              </div>
              <p className="text-3xl font-bold text-purple-600">{stats.completedStudents}</p>
              <p className="text-xs text-[#9a9da0] mt-1">programme graduates</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Module Completion Rates */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <BookOpen className="text-[#53b7aa]" size={20} />
                Module Completion Rates
              </h2>
              <div className="space-y-4">
                {moduleCompletionData.map((module, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-[#5a5d5b]">{module.module}</span>
                      <span className="text-sm font-medium text-[#404541]">{module.completed}/{module.total} ({module.rate}%)</span>
                    </div>
                    <Progress value={module.rate} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Cohort Comparison */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <BarChart3 className="text-[#a6b836]" size={20} />
                Cohort Comparison
              </h2>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-[#404541]">Cohort 1</span>
                    <Badge className="bg-[#a6b836]/20 text-[#a6b836]">{cohort1Students.length} students</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#f8fbfb] rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-[#a6b836]">{cohort1Avg}%</p>
                      <p className="text-xs text-[#9a9da0]">Avg. Progress</p>
                    </div>
                    <div className="bg-[#f8fbfb] rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-[#53b7aa]">{cohort1Attendance}%</p>
                      <p className="text-xs text-[#9a9da0]">Attendance</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-[#404541]">Cohort 2</span>
                    <Badge className="bg-[#53b7aa]/20 text-[#53b7aa]">{cohort2Students.length} students</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#f8fbfb] rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-[#a6b836]">{cohort2Avg}%</p>
                      <p className="text-xs text-[#9a9da0]">Avg. Progress</p>
                    </div>
                    <div className="bg-[#f8fbfb] rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-[#53b7aa]">{cohort2Attendance}%</p>
                      <p className="text-xs text-[#9a9da0]">Attendance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Student Status Distribution */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4">Student Status Distribution</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">{stats.activeStudents}</p>
                    <p className="text-sm text-green-700">Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="text-orange-600" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-orange-600">{stats.atRiskStudents}</p>
                    <p className="text-sm text-orange-700">At Risk</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#a6b836]/10 rounded-lg">
                  <div className="w-12 h-12 bg-[#a6b836]/20 rounded-lg flex items-center justify-center">
                    <Award className="text-[#a6b836]" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#a6b836]">{stats.completedStudents}</p>
                    <p className="text-sm text-[#5a5d5b]">Completed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Clock className="text-gray-600" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-600">0</p>
                    <p className="text-sm text-gray-700">Inactive</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pending Work Summary */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4">Pending Work Summary</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileCheck className="text-orange-600" size={24} />
                    <div>
                      <p className="font-medium text-[#404541]">Evidence Reviews</p>
                      <p className="text-sm text-[#9a9da0]">Awaiting your review</p>
                    </div>
                  </div>
                  <Badge className="bg-orange-100 text-orange-700 text-lg px-3 py-1">{stats.pendingEvidence}</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="text-purple-600" size={24} />
                    <div>
                      <p className="font-medium text-[#404541]">Assessment Grading</p>
                      <p className="text-sm text-[#9a9da0]">Pending your grades</p>
                    </div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-700 text-lg px-3 py-1">{stats.pendingAssessments}</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-[#53b7aa]/10 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="text-[#53b7aa]" size={24} />
                    <div>
                      <p className="font-medium text-[#404541]">Upcoming Sessions</p>
                      <p className="text-sm text-[#9a9da0]">Sessions this week</p>
                    </div>
                  </div>
                  <Badge className="bg-[#53b7aa]/20 text-[#53b7aa] text-lg px-3 py-1">{mockTutorSessions.filter(s => s.status === 'upcoming').length}</Badge>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
