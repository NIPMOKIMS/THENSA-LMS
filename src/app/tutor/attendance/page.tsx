'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckSquare, Users, Monitor, MapPin, Calendar, Clock, CheckCircle, XCircle, AlertCircle, QrCode, Download } from 'lucide-react';
import { mockTutorSessions, mockStudents } from '@/lib/tutorData';

export default function TutorAttendancePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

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

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Attendance Management</h1>
                <p className="text-[#9a9da0] mt-1">Track and record session attendance</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="border-[#e5e8e8]">
                  <QrCode size={16} className="mr-2" />
                  Generate QR
                </Button>
                <Button className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                  <Download size={16} className="mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                  <Calendar className="text-[#53b7aa]" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#404541]">{mockTutorSessions.length}</p>
                  <p className="text-xs text-[#9a9da0]">Total Sessions</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{mockTutorSessions.filter(s => s.status === 'completed').length}</p>
                  <p className="text-xs text-[#9a9da0]">Completed</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-blue-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{mockTutorSessions.filter(s => s.status === 'upcoming').length}</p>
                  <p className="text-xs text-[#9a9da0]">Upcoming</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sessions List */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
            <div className="p-4 border-b border-[#e5e8e8]">
              <h2 className="font-semibold text-[#404541]">Sessions</h2>
            </div>
            <div className="divide-y divide-[#e5e8e8]">
              {mockTutorSessions.map((session) => (
                <div key={session.id} className="p-4 hover:bg-[#f8fbfb] transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${session.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'}`}>
                        {session.sessionType === 'online' ? <Monitor className="text-blue-600" size={24} /> : <MapPin className="text-purple-600" size={24} />}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#404541]">{session.title}</h3>
                        <p className="text-sm text-[#9a9da0]">{session.moduleName}</p>
                        <div className="flex items-center gap-3 mt-1 text-sm text-[#5a5d5b]">
                          <span className="flex items-center gap-1"><Calendar size={14} /> {session.date}</span>
                          <span className="flex items-center gap-1"><Clock size={14} /> {session.startTime} - {session.endTime}</span>
                          <span className="flex items-center gap-1"><Users size={14} /> {session.registeredCount} registered</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {session.status === 'completed' && (
                        <div className="text-right mr-4">
                          <p className="text-lg font-bold text-green-600">{session.attendedCount}/{session.registeredCount}</p>
                          <p className="text-xs text-[#9a9da0]">attended</p>
                        </div>
                      )}
                      <Badge className={
                        session.status === 'completed' ? 'bg-green-100 text-green-700' :
                        session.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }>{session.status}</Badge>
                      {session.status === 'completed' ? (
                        <Button variant="outline" size="sm">View Details</Button>
                      ) : (
                        <Button size="sm" className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">Take Attendance</Button>
                      )}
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
