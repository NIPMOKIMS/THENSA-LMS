'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  Search,
  Mail,
  Phone,
  Building2,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  ChevronRight,
  Eye,
  MessageSquare,
  X
} from 'lucide-react';
import { mockStudents, StudentOverview } from '@/lib/tutorData';

function StudentsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [cohortFilter, setCohortFilter] = useState<'all' | 'Cohort 1' | 'Cohort 2'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'at-risk' | 'completed' | 'inactive'>('all');
  const [selectedStudent, setSelectedStudent] = useState<StudentOverview | null>(null);

  useEffect(() => {
    const filterParam = searchParams.get('filter');
    if (filterParam === 'at-risk') {
      setStatusFilter('at-risk');
    }
  }, [searchParams]);

  const filteredStudents = mockStudents.filter(student => {
    const matchesSearch = student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.institution.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCohort = cohortFilter === 'all' || student.cohort === cohortFilter;
    const matchesStatus = statusFilter === 'all' || student.status === statusFilter;
    return matchesSearch && matchesCohort && matchesStatus;
  });

  const getStatusBadge = (status: StudentOverview['status']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-700">Active</Badge>;
      case 'at-risk':
        return <Badge className="bg-orange-100 text-orange-700">At Risk</Badge>;
      case 'completed':
        return <Badge className="bg-[#a6b836]/20 text-[#a6b836]">Completed</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-100 text-gray-700">Inactive</Badge>;
    }
  };

  return (
    <>
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                <Users className="text-[#53b7aa]" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#404541]">{mockStudents.length}</p>
                <p className="text-xs text-[#9a9da0]">Total Students</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-green-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600">{mockStudents.filter(s => s.status === 'active').length}</p>
                <p className="text-xs text-[#9a9da0]">Active</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="text-orange-600" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-600">{mockStudents.filter(s => s.status === 'at-risk').length}</p>
                <p className="text-xs text-[#9a9da0]">At Risk</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="text-[#a6b836]" size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#a6b836]">{mockStudents.filter(s => s.status === 'completed').length}</p>
                <p className="text-xs text-[#9a9da0]">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-[#e5e8e8] p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
              <Input
                placeholder="Search by name, email, or institution..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-[#e5e8e8]"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <select
                value={cohortFilter}
                onChange={(e) => setCohortFilter(e.target.value as typeof cohortFilter)}
                className="px-3 py-2 border border-[#e5e8e8] rounded-lg text-sm text-[#404541] bg-white"
              >
                <option value="all">All Cohorts</option>
                <option value="Cohort 1">Cohort 1</option>
                <option value="Cohort 2">Cohort 2</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="px-3 py-2 border border-[#e5e8e8] rounded-lg text-sm text-[#404541] bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="at-risk">At Risk</option>
                <option value="completed">Completed</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
          <div className="p-4 border-b border-[#e5e8e8]">
            <h2 className="font-semibold text-[#404541]">
              {filteredStudents.length} Student{filteredStudents.length !== 1 ? 's' : ''} Found
            </h2>
          </div>
          <div className="divide-y divide-[#e5e8e8]">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="p-4 hover:bg-[#f8fbfb] transition-colors cursor-pointer"
                onClick={() => setSelectedStudent(student)}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold text-lg">
                      {student.avatarInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-[#404541]">{student.fullName}</h3>
                        {getStatusBadge(student.status)}
                      </div>
                      <p className="text-sm text-[#9a9da0]">{student.designation}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-[#5a5d5b]">
                        <span className="flex items-center gap-1">
                          <Mail size={14} />
                          {student.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building2 size={14} />
                          {student.institution}
                        </span>
                        <Badge variant="outline" className="text-xs">{student.cohort}</Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#404541]">{student.overallProgress}%</p>
                      <p className="text-xs text-[#9a9da0]">Progress</p>
                      <Progress value={student.overallProgress} className="h-1 w-20 mt-1" />
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#53b7aa]">{student.attendanceRate}%</p>
                      <p className="text-xs text-[#9a9da0]">Attendance</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-semibold text-[#404541]">{student.completedModules}/{student.totalModules}</p>
                      <p className="text-xs text-[#9a9da0]">Modules</p>
                    </div>
                    <ChevronRight className="text-[#9a9da0]" size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Student Detail Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedStudent(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#e5e8e8]">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold text-xl">
                    {selectedStudent.avatarInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-[#404541]">{selectedStudent.fullName}</h2>
                      {getStatusBadge(selectedStudent.status)}
                    </div>
                    <p className="text-[#9a9da0]">{selectedStudent.designation}</p>
                    <Badge variant="outline" className="mt-1">{selectedStudent.cohort}</Badge>
                  </div>
                </div>
                <button onClick={() => setSelectedStudent(null)} className="text-[#9a9da0] hover:text-[#404541]">
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                  <Mail className="text-[#53b7aa]" size={20} />
                  <div>
                    <p className="text-xs text-[#9a9da0]">Email</p>
                    <p className="text-sm text-[#404541]">{selectedStudent.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                  <Phone className="text-[#53b7aa]" size={20} />
                  <div>
                    <p className="text-xs text-[#9a9da0]">Phone</p>
                    <p className="text-sm text-[#404541]">{selectedStudent.contactNumber}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                  <Building2 className="text-[#53b7aa]" size={20} />
                  <div>
                    <p className="text-xs text-[#9a9da0]">Institution</p>
                    <p className="text-sm text-[#404541]">{selectedStudent.institution}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                  <Calendar className="text-[#53b7aa]" size={20} />
                  <div>
                    <p className="text-xs text-[#9a9da0]">Enrolled</p>
                    <p className="text-sm text-[#404541]">{new Date(selectedStudent.enrollmentDate).toLocaleDateString('en-ZA')}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-[#404541] mb-3">Progress Summary</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-[#a6b836]/10 rounded-lg">
                    <p className="text-3xl font-bold text-[#a6b836]">{selectedStudent.overallProgress}%</p>
                    <p className="text-sm text-[#5a5d5b]">Overall Progress</p>
                    <Progress value={selectedStudent.overallProgress} className="h-2 mt-2" />
                  </div>
                  <div className="text-center p-4 bg-[#53b7aa]/10 rounded-lg">
                    <p className="text-3xl font-bold text-[#53b7aa]">{selectedStudent.attendanceRate}%</p>
                    <p className="text-sm text-[#5a5d5b]">Attendance Rate</p>
                  </div>
                  <div className="text-center p-4 bg-purple-100 rounded-lg">
                    <p className="text-3xl font-bold text-purple-600">{selectedStudent.completedModules}/{selectedStudent.totalModules}</p>
                    <p className="text-sm text-[#5a5d5b]">Modules Completed</p>
                  </div>
                </div>
              </div>

              {selectedStudent.pendingEvidence > 0 && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-2 text-orange-700">
                    <AlertTriangle size={20} />
                    <p className="font-medium">{selectedStudent.pendingEvidence} pending evidence submission(s)</p>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button className="flex-1 bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white">
                  <MessageSquare size={16} className="mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="flex-1 border-[#e5e8e8]">
                  <Eye size={16} className="mr-2" />
                  View Full Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function TutorStudentsPage() {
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

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Student Management</h1>
              <p className="text-[#9a9da0] mt-1">View and manage your enrolled students</p>
            </div>
          </div>
        </header>

        <Suspense fallback={<div className="p-8 text-center text-[#9a9da0]">Loading...</div>}>
          <StudentsContent />
        </Suspense>
      </div>
    </div>
  );
}
