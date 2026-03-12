'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  ClipboardList,
  Upload,
  Award,
  Bell,
  Calendar,
  AlertCircle,
  MessageSquare,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import {
  mockLearnerProfile,
  mockModules,
  mockAnnouncements,
  mockDeadlines,
  mockCertificates,
  calculateOverallProgress,
  getModulesByStatus,
  getPendingEvidenceCount,
  getUnreadAnnouncementsCount
} from '@/lib/learnerData';

export default function DashboardPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      setIsLoading(false);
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

  const overallProgress = calculateOverallProgress(mockModules);
  const completedModules = getModulesByStatus(mockModules, 'completed').length;
  const inProgressModules = getModulesByStatus(mockModules, 'in-progress').length;
  const pendingEvidence = getPendingEvidenceCount(mockModules);
  const unreadAnnouncements = getUnreadAnnouncementsCount(mockAnnouncements);
  const issuedCertificates = mockCertificates.filter(c => c.status === 'issued').length;

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">
                  Welcome back, {mockLearnerProfile.fullName.split(' ')[0]}!
                </h1>
                <p className="text-[#9a9da0] mt-1">
                  {mockLearnerProfile.enrolledProgramme}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="relative p-2 hover:bg-[#f8fbfb] rounded-lg transition-colors">
                  <Bell size={20} className="text-[#404541]" />
                  {unreadAnnouncements > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                <div className="w-10 h-10 bg-[#a6b836] text-white rounded-full flex items-center justify-center font-semibold">
                  {mockLearnerProfile.avatarInitials}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Progress Overview Card - Full Width */}
          <div className="bg-gradient-to-r from-[#a6b836] to-[#8fa02e] rounded-xl p-6 mb-6 text-white">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <TrendingUp size={28} />
                </div>
                <div>
                  <p className="text-white/80 text-sm">Overall Progress</p>
                  <p className="text-3xl font-bold">{overallProgress}%</p>
                </div>
              </div>
              <div className="flex-1 max-w-md">
                <div className="flex justify-between text-sm mb-2 text-white/80">
                  <span>{completedModules} of {mockModules.length} modules completed</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                  <div
                    className="bg-white h-3 rounded-full transition-all"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs mt-2 text-white/70">
                  <span>{completedModules} Completed</span>
                  <span>{inProgressModules} In Progress</span>
                  <span>{mockModules.length - completedModules - inProgressModules} Not Started</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <button
              onClick={() => router.push('/modules')}
              className="bg-white rounded-xl border border-[#e5e8e8] p-4 hover:shadow-md hover:border-[#a6b836] transition-all text-left group"
            >
              <div className="w-10 h-10 bg-[#a6b836]/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-[#a6b836]/20 transition-colors">
                <BookOpen className="text-[#a6b836]" size={20} />
              </div>
              <p className="font-medium text-[#404541]">My Modules</p>
              <p className="text-sm text-[#9a9da0]">{inProgressModules} in progress</p>
            </button>

            <button
              onClick={() => router.push('/assessments')}
              className="bg-white rounded-xl border border-[#e5e8e8] p-4 hover:shadow-md hover:border-orange-400 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-orange-200 transition-colors">
                <ClipboardList className="text-orange-600" size={20} />
              </div>
              <p className="font-medium text-[#404541]">Assessments</p>
              <p className="text-sm text-[#9a9da0]">{mockDeadlines.filter(d => d.type !== 'evidence').length} pending</p>
            </button>

            <button
              onClick={() => router.push('/discussions')}
              className="bg-white rounded-xl border border-[#e5e8e8] p-4 hover:shadow-md hover:border-[#53b7aa] transition-all text-left group"
            >
              <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-[#53b7aa]/20 transition-colors">
                <MessageSquare className="text-[#53b7aa]" size={20} />
              </div>
              <p className="font-medium text-[#404541]">Discussions</p>
              <p className="text-sm text-[#9a9da0]">3 new replies</p>
            </button>

            <button
              onClick={() => router.push('/certificates')}
              className="bg-white rounded-xl border border-[#e5e8e8] p-4 hover:shadow-md hover:border-purple-400 transition-all text-left group"
            >
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-purple-200 transition-colors">
                <Award className="text-purple-600" size={20} />
              </div>
              <p className="font-medium text-[#404541]">Certificates</p>
              <p className="text-sm text-[#9a9da0]">{issuedCertificates} issued</p>
            </button>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <h3 className="font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <Calendar size={18} className="text-[#a6b836]" />
                Upcoming Deadlines
              </h3>
              <div className="space-y-3">
                {mockDeadlines.slice(0, 3).map((deadline) => (
                  <div key={deadline.id} className="flex items-start gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      deadline.type === 'quiz' ? 'bg-purple-100' :
                      deadline.type === 'assignment' ? 'bg-orange-100' :
                      'bg-[#53b7aa]/10'
                    }`}>
                      {deadline.type === 'quiz' ? <ClipboardList size={16} className="text-purple-600" /> :
                       deadline.type === 'assignment' ? <ClipboardList size={16} className="text-orange-600" /> :
                       <Upload size={16} className="text-[#53b7aa]" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#404541] truncate">{deadline.title}</p>
                      <p className="text-xs text-[#9a9da0]">{deadline.moduleName}</p>
                      <p className="text-xs text-orange-600 font-medium mt-1">
                        {deadline.daysRemaining} days remaining
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-4 border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
                onClick={() => router.push('/assessments')}
              >
                View All Assessments
              </Button>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <h3 className="font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <Bell size={18} className="text-[#a6b836]" />
                Announcements
                {unreadAnnouncements > 0 && (
                  <Badge className="bg-red-500 text-white text-xs">{unreadAnnouncements} new</Badge>
                )}
              </h3>
              <div className="space-y-3">
                {mockAnnouncements.slice(0, 3).map((announcement) => (
                  <div
                    key={announcement.id}
                    className={`p-3 rounded-lg border-l-4 ${
                      announcement.type === 'success' ? 'bg-green-50 border-green-500' :
                      announcement.type === 'warning' ? 'bg-orange-50 border-orange-500' :
                      'bg-blue-50 border-blue-500'
                    } ${!announcement.isRead ? 'ring-1 ring-[#a6b836]/20' : ''}`}
                  >
                    <p className="text-sm font-medium text-[#404541]">{announcement.title}</p>
                    <p className="text-xs text-[#5a5d5b] mt-1 line-clamp-2">{announcement.message}</p>
                    <p className="text-xs text-[#9a9da0] mt-2">
                      {new Date(announcement.date).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Evidence Pending Alert */}
          {pendingEvidence > 0 && (
            <div className="mt-6 bg-orange-50 rounded-xl border border-orange-200 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <AlertCircle className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-[#404541]">Evidence Uploads Pending</p>
                    <p className="text-sm text-orange-600">{pendingEvidence} module(s) require evidence submission</p>
                  </div>
                </div>
                <Button
                  className="bg-orange-600 hover:bg-orange-700 text-white"
                  onClick={() => router.push('/evidence')}
                >
                  Upload Evidence <ArrowRight size={16} className="ml-2" />
                </Button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
