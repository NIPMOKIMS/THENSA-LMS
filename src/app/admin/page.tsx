'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Shield,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  CalendarDays,
  ArrowLeft,
  RefreshCw,
  UserCheck,
  UserX,
  Upload,
  FileSpreadsheet,
  Monitor,
  MapPin,
  Download,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';
import { mockAttendanceUploads, mockModules } from '@/lib/learnerData';

interface Registration {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  institution: string;
  designation: string;
  intake: string;
  password: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [activeTab, setActiveTab] = useState<'registrations' | 'attendance' | 'calendar'>('registrations');
  const [attendanceUploads, setAttendanceUploads] = useState(mockAttendanceUploads);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    sessionName: '',
    sessionDate: '',
    sessionType: 'online' as 'online' | 'in-person',
    moduleId: ''
  });

  useEffect(() => {
    loadRegistrations();
  }, []);

  const loadRegistrations = () => {
    const stored = localStorage.getItem('pendingRegistrations');
    if (stored) {
      setRegistrations(JSON.parse(stored));
    }
  };

  const handleApprove = (id: string) => {
    const updated = registrations.map(reg => {
      if (reg.id === id) {
        return { ...reg, status: 'approved' as const };
      }
      return reg;
    });
    setRegistrations(updated);
    localStorage.setItem('pendingRegistrations', JSON.stringify(updated));

    const approvedReg = updated.find(r => r.id === id);
    if (approvedReg) {
      const approvedUsers = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
      approvedUsers.push({
        email: approvedReg.email,
        password: approvedReg.password,
        fullName: approvedReg.fullName,
        institution: approvedReg.institution,
        intake: approvedReg.intake
      });
      localStorage.setItem('approvedUsers', JSON.stringify(approvedUsers));
    }
  };

  const handleReject = (id: string) => {
    const updated = registrations.map(reg => {
      if (reg.id === id) {
        return { ...reg, status: 'rejected' as const };
      }
      return reg;
    });
    setRegistrations(updated);
    localStorage.setItem('pendingRegistrations', JSON.stringify(updated));
  };

  const handleUploadAttendance = () => {
    const newUpload = {
      id: `upload-${Date.now()}`,
      fileName: `Attendance_${uploadForm.sessionDate.replace(/-/g, '')}.xlsx`,
      uploadDate: new Date().toISOString().split('T')[0],
      sessionDate: uploadForm.sessionDate,
      sessionType: uploadForm.sessionType,
      sessionName: uploadForm.sessionName,
      uploadedBy: 'Admin User',
      learnersCount: Math.floor(Math.random() * 10) + 20,
      status: 'processed' as const
    };
    setAttendanceUploads([newUpload, ...attendanceUploads]);
    setShowUploadModal(false);
    setUploadForm({ sessionName: '', sessionDate: '', sessionType: 'online', moduleId: '' });
  };

  const filteredRegistrations = registrations.filter(reg => {
    if (filter === 'all') return true;
    return reg.status === filter;
  });

  const pendingCount = registrations.filter(r => r.status === 'pending').length;
  const approvedCount = registrations.filter(r => r.status === 'approved').length;
  const rejectedCount = registrations.filter(r => r.status === 'rejected').length;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-ZA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fbfb]">
      {/* Header */}
      <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-[#404541] hover:bg-[#f8fbfb]">
                  <ArrowLeft size={20} className="mr-2" />
                  Back
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#a6b836] rounded-lg flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[#404541]">Admin Portal</h1>
                  <p className="text-sm text-[#9a9da0]">Manage registrations and attendance</p>
                </div>
              </div>
            </div>
            <Button
              onClick={loadRegistrations}
              variant="outline"
              className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
            >
              <RefreshCw size={16} className="mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === 'registrations' ? 'default' : 'outline'}
            onClick={() => setActiveTab('registrations')}
            className={activeTab === 'registrations'
              ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
              : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
            }
          >
            <Users size={16} className="mr-2" />
            User Registrations
            {pendingCount > 0 && (
              <Badge className="ml-2 bg-orange-500 text-white">{pendingCount}</Badge>
            )}
          </Button>
          <Button
            variant={activeTab === 'attendance' ? 'default' : 'outline'}
            onClick={() => setActiveTab('attendance')}
            className={activeTab === 'attendance'
              ? 'bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white'
              : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
            }
          >
            <Calendar size={16} className="mr-2" />
            Attendance Tracking
          </Button>
          <Link href="/tutor/calendar">
            <Button
              variant="outline"
              className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
            >
              <CalendarDays size={16} className="mr-2" />
              Manage Timetable
              <ExternalLink size={14} className="ml-2" />
            </Button>
          </Link>
        </div>

        {/* Registrations Tab */}
        {activeTab === 'registrations' && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Total Registrations</p>
                    <p className="text-2xl font-bold text-[#404541]">{registrations.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-[#f8fbfb] rounded-lg flex items-center justify-center">
                    <Users className="text-[#404541]" size={24} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Pending</p>
                    <p className="text-2xl font-bold text-orange-600">{pendingCount}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                    <Clock className="text-orange-600" size={24} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Approved</p>
                    <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Rejected</p>
                    <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
                  </div>
                  <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                    <XCircle className="text-red-600" size={24} />
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 mb-6">
              {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => (
                <Button
                  key={status}
                  variant={filter === status ? 'default' : 'outline'}
                  onClick={() => setFilter(status)}
                  className={filter === status
                    ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                    : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
                  }
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                  {status === 'pending' && pendingCount > 0 && (
                    <Badge className="ml-2 bg-orange-500 text-white">{pendingCount}</Badge>
                  )}
                </Button>
              ))}
            </div>

            {/* Registrations List */}
            <div className="space-y-4">
              {filteredRegistrations.length === 0 ? (
                <div className="bg-white rounded-lg border border-[#e5e8e8] p-12 text-center">
                  <Users className="mx-auto text-[#9a9da0] mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-[#404541] mb-2">No registrations found</h3>
                  <p className="text-[#9a9da0]">
                    {filter === 'all'
                      ? 'No users have registered yet.'
                      : `No ${filter} registrations.`}
                  </p>
                </div>
              ) : (
                filteredRegistrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="bg-white rounded-lg border border-[#e5e8e8] p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <h3 className="text-lg font-semibold text-[#404541]">{reg.fullName}</h3>
                          <Badge className={
                            reg.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                            reg.status === 'approved' ? 'bg-green-100 text-green-700' :
                            'bg-red-100 text-red-700'
                          }>
                            {reg.status.charAt(0).toUpperCase() + reg.status.slice(1)}
                          </Badge>
                          <Badge className="bg-[#53b7aa] text-white">{reg.intake}</Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-[#5a5d5b]">
                            <Mail size={16} className="text-[#9a9da0]" />
                            {reg.email}
                          </div>
                          <div className="flex items-center gap-2 text-[#5a5d5b]">
                            <Phone size={16} className="text-[#9a9da0]" />
                            {reg.contactNumber}
                          </div>
                          <div className="flex items-center gap-2 text-[#5a5d5b]">
                            <Building2 size={16} className="text-[#9a9da0]" />
                            {reg.institution}
                          </div>
                          <div className="flex items-center gap-2 text-[#5a5d5b]">
                            <Briefcase size={16} className="text-[#9a9da0]" />
                            {reg.designation}
                          </div>
                          <div className="flex items-center gap-2 text-[#5a5d5b]">
                            <Calendar size={16} className="text-[#9a9da0]" />
                            {formatDate(reg.submittedAt)}
                          </div>
                        </div>
                      </div>

                      {reg.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleApprove(reg.id)}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            <UserCheck size={16} className="mr-2" />
                            Approve
                          </Button>
                          <Button
                            onClick={() => handleReject(reg.id)}
                            variant="outline"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                          >
                            <UserX size={16} className="mr-2" />
                            Reject
                          </Button>
                        </div>
                      )}

                      {reg.status === 'approved' && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle size={20} />
                          <span className="font-medium">Approved</span>
                        </div>
                      )}

                      {reg.status === 'rejected' && (
                        <div className="flex items-center gap-2 text-red-600">
                          <XCircle size={20} />
                          <span className="font-medium">Rejected</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <>
            {/* Info Banner */}
            <div className="bg-[#53b7aa]/10 rounded-lg p-4 border border-[#53b7aa]/20 mb-6">
              <p className="text-sm text-[#5a5d5b]">
                <strong>Hybrid Session Attendance Tracking:</strong> Upload attendance registers for in-person or virtual tutoring sessions.
                Attendance data is linked to each learner's course record for complete tracking of engagement and participation.
              </p>
            </div>

            {/* Upload Button */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-[#404541]">Attendance Records</h2>
              <Button
                onClick={() => setShowUploadModal(true)}
                className="bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white"
              >
                <Upload size={16} className="mr-2" />
                Upload Attendance Register
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Total Sessions</p>
                    <p className="text-2xl font-bold text-[#404541]">{attendanceUploads.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                    <Calendar className="text-[#53b7aa]" size={24} />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">Online Sessions</p>
                    <p className="text-2xl font-bold text-blue-600">{attendanceUploads.filter(u => u.sessionType === 'online').length}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Monitor className="text-blue-600" size={24} />
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-[#e5e8e8] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#9a9da0]">In-Person Sessions</p>
                    <p className="text-2xl font-bold text-purple-600">{attendanceUploads.filter(u => u.sessionType === 'in-person').length}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                    <MapPin className="text-purple-600" size={24} />
                  </div>
                </div>
              </div>
            </div>

            {/* Uploads List */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
              <div className="p-4 border-b border-[#e5e8e8]">
                <h3 className="font-semibold text-[#404541]">Uploaded Attendance Registers</h3>
              </div>
              <div className="divide-y divide-[#e5e8e8]">
                {attendanceUploads.map((upload) => (
                  <div key={upload.id} className="p-4 flex items-center justify-between hover:bg-[#f8fbfb]">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        upload.sessionType === 'online' ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        <FileSpreadsheet className={upload.sessionType === 'online' ? 'text-blue-600' : 'text-purple-600'} size={24} />
                      </div>
                      <div>
                        <p className="font-medium text-[#404541]">{upload.sessionName}</p>
                        <div className="flex items-center gap-4 text-sm text-[#9a9da0]">
                          <span>{new Date(upload.sessionDate).toLocaleDateString('en-ZA')}</span>
                          <span>{upload.learnersCount} learners</span>
                          <span>Uploaded: {new Date(upload.uploadDate).toLocaleDateString('en-ZA')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={upload.sessionType === 'online' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}>
                        {upload.sessionType === 'online' ? 'Online' : 'In-Person'}
                      </Badge>
                      <Badge className={
                        upload.status === 'processed' ? 'bg-green-100 text-green-700' :
                        upload.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }>
                        {upload.status.charAt(0).toUpperCase() + upload.status.slice(1)}
                      </Badge>
                      <Button variant="outline" size="sm" className="border-[#e5e8e8]">
                        <Download size={14} className="mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Info Box */}
        <div className="mt-8 bg-[rgba(166,184,54,0.1)] rounded-lg border border-[#a6b836]/20 p-6">
          <h3 className="font-semibold text-[#404541] mb-2">Demo Mode</h3>
          <p className="text-sm text-[#5a5d5b] mb-4">
            This is a simulated admin portal. In a real application:
          </p>
          <ul className="text-sm text-[#5a5d5b] space-y-1 list-disc list-inside">
            <li>Approved users would receive an email notification</li>
            <li>Attendance uploads would process Excel/CSV files</li>
            <li>Data would be stored in a secure database</li>
            <li>Progress dashboards would be available to learners, tutors, and administrators</li>
          </ul>
        </div>
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowUploadModal(false)}>
          <div className="bg-white rounded-xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold text-[#404541] mb-4">Upload Attendance Register</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Session Name</label>
                <Input
                  value={uploadForm.sessionName}
                  onChange={e => setUploadForm({...uploadForm, sessionName: e.target.value})}
                  placeholder="e.g., Module 3: Industry Workshop"
                  className="border-[#e5e8e8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Session Date</label>
                <Input
                  type="date"
                  value={uploadForm.sessionDate}
                  onChange={e => setUploadForm({...uploadForm, sessionDate: e.target.value})}
                  className="border-[#e5e8e8]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Session Type</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setUploadForm({...uploadForm, sessionType: 'online'})}
                    className={`flex-1 p-3 rounded-lg border-2 flex items-center justify-center gap-2 ${
                      uploadForm.sessionType === 'online' ? 'border-blue-500 bg-blue-50' : 'border-[#e5e8e8]'
                    }`}
                  >
                    <Monitor size={20} className={uploadForm.sessionType === 'online' ? 'text-blue-600' : 'text-[#9a9da0]'} />
                    <span className={uploadForm.sessionType === 'online' ? 'text-blue-600 font-medium' : 'text-[#5a5d5b]'}>Online</span>
                  </button>
                  <button
                    onClick={() => setUploadForm({...uploadForm, sessionType: 'in-person'})}
                    className={`flex-1 p-3 rounded-lg border-2 flex items-center justify-center gap-2 ${
                      uploadForm.sessionType === 'in-person' ? 'border-purple-500 bg-purple-50' : 'border-[#e5e8e8]'
                    }`}
                  >
                    <MapPin size={20} className={uploadForm.sessionType === 'in-person' ? 'text-purple-600' : 'text-[#9a9da0]'} />
                    <span className={uploadForm.sessionType === 'in-person' ? 'text-purple-600 font-medium' : 'text-[#5a5d5b]'}>In-Person</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#404541] mb-2">Module</label>
                <select
                  value={uploadForm.moduleId}
                  onChange={e => setUploadForm({...uploadForm, moduleId: e.target.value})}
                  className="w-full p-2 border border-[#e5e8e8] rounded-lg text-[#404541]"
                >
                  <option value="">Select a module</option>
                  {mockModules.map(m => (
                    <option key={m.id} value={m.id}>Module {m.number}: {m.title}</option>
                  ))}
                </select>
              </div>

              <div className="border-2 border-dashed border-[#e5e8e8] rounded-lg p-6 text-center">
                <Upload className="mx-auto text-[#9a9da0] mb-2" size={32} />
                <p className="text-sm text-[#5a5d5b] mb-1">Drag and drop your file here</p>
                <p className="text-xs text-[#9a9da0]">or click to browse (Excel, CSV)</p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1 border-[#e5e8e8]" onClick={() => setShowUploadModal(false)}>
                Cancel
              </Button>
              <Button
                className="flex-1 bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white"
                onClick={handleUploadAttendance}
                disabled={!uploadForm.sessionName || !uploadForm.sessionDate}
              >
                <Upload size={16} className="mr-2" />
                Upload
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
