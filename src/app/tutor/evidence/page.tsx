'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  FileCheck,
  FileText,
  Download,
  CheckCircle,
  XCircle,
  Clock,
  User,
  BookOpen,
  Calendar,
  Search,
  Filter,
  MessageSquare,
  RotateCcw,
  X
} from 'lucide-react';
import { mockEvidenceSubmissions, EvidenceSubmission, formatDateTime, mockTutorProfile } from '@/lib/tutorData';

export default function TutorEvidencePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<EvidenceSubmission[]>(mockEvidenceSubmissions);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<EvidenceSubmission | null>(null);
  const [feedback, setFeedback] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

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

  const filteredSubmissions = submissions.filter(sub => {
    const matchesFilter = filter === 'all' || sub.status === filter;
    const matchesSearch = sub.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sub.moduleName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sub.fileName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pendingCount = submissions.filter(s => s.status === 'pending').length;
  const approvedCount = submissions.filter(s => s.status === 'approved').length;
  const rejectedCount = submissions.filter(s => s.status === 'rejected').length;

  const handleApprove = () => {
    if (!selectedSubmission) return;
    const updated = submissions.map(s => {
      if (s.id === selectedSubmission.id) {
        return {
          ...s,
          status: 'approved' as const,
          feedback: feedback || 'Evidence approved.',
          reviewedBy: mockTutorProfile.fullName,
          reviewedAt: new Date().toISOString()
        };
      }
      return s;
    });
    setSubmissions(updated);
    setSelectedSubmission(null);
    setFeedback('');
    setSuccessMessage('Evidence approved successfully!');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleReject = () => {
    if (!selectedSubmission || !feedback.trim()) {
      alert('Please provide feedback before rejecting.');
      return;
    }
    const updated = submissions.map(s => {
      if (s.id === selectedSubmission.id) {
        return {
          ...s,
          status: 'rejected' as const,
          feedback: feedback,
          reviewedBy: mockTutorProfile.fullName,
          reviewedAt: new Date().toISOString()
        };
      }
      return s;
    });
    setSubmissions(updated);
    setSelectedSubmission(null);
    setFeedback('');
    setSuccessMessage('Evidence rejected. Student has been notified.');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleRequestResubmit = () => {
    if (!selectedSubmission || !feedback.trim()) {
      alert('Please provide feedback for the resubmission request.');
      return;
    }
    const updated = submissions.map(s => {
      if (s.id === selectedSubmission.id) {
        return {
          ...s,
          status: 'resubmit-requested' as const,
          feedback: feedback,
          reviewedBy: mockTutorProfile.fullName,
          reviewedAt: new Date().toISOString()
        };
      }
      return s;
    });
    setSubmissions(updated);
    setSelectedSubmission(null);
    setFeedback('');
    setSuccessMessage('Resubmission requested. Student has been notified.');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getStatusBadge = (status: EvidenceSubmission['status']) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-orange-100 text-orange-700"><Clock size={12} className="mr-1" /> Pending</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-700"><CheckCircle size={12} className="mr-1" /> Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-700"><XCircle size={12} className="mr-1" /> Rejected</Badge>;
      case 'resubmit-requested':
        return <Badge className="bg-blue-100 text-blue-700"><RotateCcw size={12} className="mr-1" /> Resubmit</Badge>;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        {/* Success Toast */}
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-right">
            <CheckCircle size={20} />
            <span>{successMessage}</span>
          </div>
        )}

        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Evidence Review</h1>
              <p className="text-[#9a9da0] mt-1">Review and approve student evidence submissions</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div 
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all ${filter === 'pending' ? 'border-orange-400 ring-2 ring-orange-100' : 'border-[#e5e8e8] hover:border-orange-300'}`}
              onClick={() => setFilter('pending')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="text-orange-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">{pendingCount}</p>
                  <p className="text-xs text-[#9a9da0]">Pending Review</p>
                </div>
              </div>
            </div>
            <div 
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all ${filter === 'approved' ? 'border-green-400 ring-2 ring-green-100' : 'border-[#e5e8e8] hover:border-green-300'}`}
              onClick={() => setFilter('approved')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
                  <p className="text-xs text-[#9a9da0]">Approved</p>
                </div>
              </div>
            </div>
            <div 
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all ${filter === 'rejected' ? 'border-red-400 ring-2 ring-red-100' : 'border-[#e5e8e8] hover:border-red-300'}`}
              onClick={() => setFilter('rejected')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <XCircle className="text-red-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
                  <p className="text-xs text-[#9a9da0]">Rejected</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search and Filter */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
                <Input
                  placeholder="Search by student name, module, or file..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-[#e5e8e8]"
                />
              </div>
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#53b7aa] hover:bg-[#53b7aa]/90' : ''}
              >
                All ({submissions.length})
              </Button>
            </div>
          </div>

          {/* Submissions List */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
            <div className="p-4 border-b border-[#e5e8e8]">
              <h2 className="font-semibold text-[#404541]">
                {filteredSubmissions.length} Submission{filteredSubmissions.length !== 1 ? 's' : ''}
              </h2>
            </div>
            <div className="divide-y divide-[#e5e8e8]">
              {filteredSubmissions.length > 0 ? (
                filteredSubmissions.map((submission) => (
                  <div
                    key={submission.id}
                    className="p-4 hover:bg-[#f8fbfb] transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedSubmission(submission);
                      setFeedback(submission.feedback || '');
                    }}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                          <FileText className="text-orange-600" size={24} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-[#404541]">{submission.fileName}</h3>
                            {getStatusBadge(submission.status)}
                          </div>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-[#5a5d5b]">
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              {submission.studentName}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen size={14} />
                              Module {submission.moduleNumber}: {submission.moduleName}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-xs text-[#9a9da0]">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} />
                              Submitted: {formatDateTime(submission.submittedAt)}
                            </span>
                            <span>{submission.fileSize}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {submission.status === 'pending' && (
                          <Button size="sm" className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                            Review
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center">
                  <FileCheck className="mx-auto text-[#9a9da0] mb-3" size={48} />
                  <p className="text-[#5a5d5b] font-medium">No submissions found</p>
                  <p className="text-sm text-[#9a9da0]">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Review Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedSubmission(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#e5e8e8]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold text-[#404541]">Review Evidence</h2>
                    {getStatusBadge(selectedSubmission.status)}
                  </div>
                  <p className="text-[#9a9da0]">{selectedSubmission.studentName}</p>
                </div>
                <button onClick={() => setSelectedSubmission(null)} className="text-[#9a9da0] hover:text-[#404541]">
                  <X size={24} />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Submission Details */}
              <div className="bg-[#f8fbfb] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FileText className="text-orange-600" size={28} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#404541]">{selectedSubmission.fileName}</p>
                    <p className="text-sm text-[#9a9da0]">{selectedSubmission.fileSize} - {selectedSubmission.fileType.toUpperCase()}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-[#9a9da0]">Module</p>
                    <p className="text-[#404541]">Module {selectedSubmission.moduleNumber}: {selectedSubmission.moduleName}</p>
                  </div>
                  <div>
                    <p className="text-[#9a9da0]">Submitted</p>
                    <p className="text-[#404541]">{formatDateTime(selectedSubmission.submittedAt)}</p>
                  </div>
                  <div>
                    <p className="text-[#9a9da0]">Student Email</p>
                    <p className="text-[#404541]">{selectedSubmission.studentEmail}</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-4 w-full">
                  <Download size={16} className="mr-2" />
                  Download File
                </Button>
              </div>

              {/* Previous Feedback (if any) */}
              {selectedSubmission.feedback && selectedSubmission.status !== 'pending' && (
                <div className="mb-6">
                  <h3 className="font-semibold text-[#404541] mb-2">Previous Feedback</h3>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <p className="text-[#5a5d5b]">{selectedSubmission.feedback}</p>
                    <p className="text-xs text-[#9a9da0] mt-2">
                      By {selectedSubmission.reviewedBy} on {selectedSubmission.reviewedAt ? formatDateTime(selectedSubmission.reviewedAt) : 'N/A'}
                    </p>
                  </div>
                </div>
              )}

              {/* Feedback Input (for pending submissions) */}
              {selectedSubmission.status === 'pending' && (
                <>
                  <div className="mb-6">
                    <label className="block font-semibold text-[#404541] mb-2">
                      Feedback <span className="text-[#9a9da0] font-normal">(required for rejection/resubmit)</span>
                    </label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Provide feedback for the student..."
                      className="w-full p-3 border border-[#e5e8e8] rounded-lg focus:border-[#a6b836] focus:ring-1 focus:ring-[#a6b836] min-h-[120px]"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button
                      onClick={handleApprove}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <CheckCircle size={16} className="mr-2" />
                      Approve
                    </Button>
                    <Button
                      onClick={handleRequestResubmit}
                      variant="outline"
                      className="flex-1 border-blue-300 text-blue-600 hover:bg-blue-50"
                    >
                      <RotateCcw size={16} className="mr-2" />
                      Request Resubmit
                    </Button>
                    <Button
                      onClick={handleReject}
                      variant="outline"
                      className="flex-1 border-red-300 text-red-600 hover:bg-red-50"
                    >
                      <XCircle size={16} className="mr-2" />
                      Reject
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
