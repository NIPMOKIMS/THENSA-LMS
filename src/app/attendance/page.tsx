'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Calendar,
  CheckCircle,
  XCircle,
  AlertCircle,
  Users,
  Monitor,
  MapPin,
  Clock,
  User,
  BookOpen
} from 'lucide-react';
import { mockAttendance, getAttendanceRate } from '@/lib/learnerData';

export default function AttendancePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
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

  const presentCount = mockAttendance.filter(a => a.status === 'present').length;
  const excusedCount = mockAttendance.filter(a => a.status === 'excused').length;
  const absentCount = mockAttendance.filter(a => a.status === 'absent').length;
  const totalCount = mockAttendance.length;
  const attendanceRate = getAttendanceRate(mockAttendance);
  const totalHours = mockAttendance
    .filter(a => a.status === 'present')
    .reduce((acc, a) => acc + parseFloat(a.duration), 0);

  const getSessionTypeIcon = (sessionType: string) => {
    switch (sessionType) {
      case 'online-tutorial':
      case 'webinar':
        return <Monitor className="text-blue-600" size={20} />;
      case 'in-person-workshop':
      case 'practical-session':
        return <MapPin className="text-purple-600" size={20} />;
      default:
        return <Calendar className="text-gray-600" size={20} />;
    }
  };

  const getSessionTypeLabel = (sessionType: string) => {
    switch (sessionType) {
      case 'online-tutorial': return 'Online Tutorial';
      case 'webinar': return 'Webinar';
      case 'in-person-workshop': return 'In-Person Workshop';
      case 'practical-session': return 'Practical Session';
      case 'virtual-workshop': return 'Virtual Workshop';
      default: return sessionType;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Attendance</h1>
              <p className="text-[#9a9da0] mt-1">Track your session attendance and participation</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Info Banner */}
          <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8] mb-6">
            <p className="text-sm text-[#5a5d5b]">
              <strong>Hybrid Session Tracking:</strong> Attendance is recorded for both in-person and virtual tutoring sessions.
              Your attendance data is linked to your course record for complete tracking of engagement and participation.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Attendance Rate</p>
                <div className="w-10 h-10 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-[#a6b836]" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-[#a6b836]">{attendanceRate}%</p>
              <Progress value={attendanceRate} className="h-2 mt-2" />
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Sessions Attended</p>
                <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                  <Calendar className="text-[#53b7aa]" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-[#404541]">{presentCount}<span className="text-lg text-[#9a9da0]">/{totalCount}</span></p>
              <p className="text-xs text-[#9a9da0] mt-1">{excusedCount} excused</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Total Hours</p>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-purple-600" size={20} />
                </div>
              </div>
              <p className="text-3xl font-bold text-purple-600">{totalHours}</p>
              <p className="text-xs text-[#9a9da0] mt-1">hours of learning</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-[#9a9da0]">Session Types</p>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="text-blue-600" size={20} />
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="flex items-center gap-1">
                  <Monitor size={14} className="text-blue-600" />
                  {mockAttendance.filter(a => a.type === 'online').length}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={14} className="text-purple-600" />
                  {mockAttendance.filter(a => a.type === 'in-person').length}
                </span>
              </div>
              <p className="text-xs text-[#9a9da0] mt-1">online / in-person</p>
            </div>
          </div>

          {/* Attendance List */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
            <div className="p-4 border-b border-[#e5e8e8]">
              <h2 className="text-lg font-semibold text-[#404541]">Session Attendance Records</h2>
            </div>
            <div className="divide-y divide-[#e5e8e8]">
              {mockAttendance.map((record) => (
                <div key={record.id} className="p-4 hover:bg-[#f8fbfb] transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        record.type === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        {getSessionTypeIcon(record.sessionType)}
                      </div>
                      <div>
                        <h3 className="font-medium text-[#404541]">{record.session}</h3>
                        <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-[#9a9da0]">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(record.date).toLocaleDateString('en-ZA', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {record.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <User size={14} />
                            {record.facilitator}
                          </span>
                        </div>
                        {record.moduleName && (
                          <p className="text-xs text-[#53b7aa] mt-1 flex items-center gap-1">
                            <BookOpen size={12} />
                            {record.moduleName}
                          </p>
                        )}
                        {record.notes && (
                          <p className="text-xs text-orange-600 mt-1 italic">{record.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={record.type === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}>
                        {getSessionTypeLabel(record.sessionType)}
                      </Badge>
                      <Badge className={
                        record.status === 'present' ? 'bg-green-100 text-green-700' :
                        record.status === 'excused' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }>
                        {record.status === 'present' ? (
                          <span className="flex items-center gap-1"><CheckCircle size={12} /> Present</span>
                        ) : record.status === 'excused' ? (
                          <span className="flex items-center gap-1"><AlertCircle size={12} /> Excused</span>
                        ) : (
                          <span className="flex items-center gap-1"><XCircle size={12} /> Absent</span>
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
