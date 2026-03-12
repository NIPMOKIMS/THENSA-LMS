'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  ClipboardList,
  FileText,
  PenTool,
  CheckCircle,
  Clock,
  User,
  BookOpen,
  Calendar,
  Search,
  X,
  Save
} from 'lucide-react';
import { mockAssessmentSubmissions, AssessmentSubmission, formatDateTime, mockTutorProfile } from '@/lib/tutorData';

export default function TutorAssessmentsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<AssessmentSubmission[]>(mockAssessmentSubmissions);
  const [filter, setFilter] = useState<'all' | 'pending' | 'graded'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<AssessmentSubmission | null>(null);
  const [score, setScore] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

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
                         sub.assessmentTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const pendingCount = submissions.filter(s => s.status === 'pending').length;
  const gradedCount = submissions.filter(s => s.status === 'graded').length;

  const handleGrade = () => {
    if (!selectedSubmission) return;
    const scoreNum = parseInt(score);
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > selectedSubmission.maxScore) {
      alert(`Please enter a valid score between 0 and ${selectedSubmission.maxScore}`);
      return;
    }

    const updated = submissions.map(s => {
      if (s.id === selectedSubmission.id) {
        return {
          ...s,
          status: 'graded' as const,
          score: scoreNum,
          feedback: feedback || 'Good work.',
          gradedBy: mockTutorProfile.fullName,
          gradedAt: new Date().toISOString()
        };
      }
      return s;
    });
    setSubmissions(updated);
    setSelectedSubmission(null);
    setScore('');
    setFeedback('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const getTypeIcon = (type: AssessmentSubmission['assessmentType']) => {
    switch (type) {
      case 'quiz':
        return <ClipboardList className="text-purple-600" size={20} />;
      case 'assignment':
        return <FileText className="text-blue-600" size={20} />;
      case 'essay':
        return <PenTool className="text-orange-600" size={20} />;
      case 'exam':
        return <ClipboardList className="text-red-600" size={20} />;
    }
  };

  const getTypeBadge = (type: AssessmentSubmission['assessmentType']) => {
    const colors = {
      quiz: 'bg-purple-100 text-purple-700',
      assignment: 'bg-blue-100 text-blue-700',
      essay: 'bg-orange-100 text-orange-700',
      exam: 'bg-red-100 text-red-700'
    };
    return <Badge className={colors[type]}>{type.charAt(0).toUpperCase() + type.slice(1)}</Badge>;
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <CheckCircle size={20} />
            <span>Assessment graded successfully!</span>
          </div>
        )}

        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Assessment Grading</h1>
              <p className="text-[#9a9da0] mt-1">Grade student quizzes, assignments, and essays</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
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
                  <p className="text-xs text-[#9a9da0]">Pending Grading</p>
                </div>
              </div>
            </div>
            <div 
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all ${filter === 'graded' ? 'border-green-400 ring-2 ring-green-100' : 'border-[#e5e8e8] hover:border-green-300'}`}
              onClick={() => setFilter('graded')}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={20} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{gradedCount}</p>
                  <p className="text-xs text-[#9a9da0]">Graded</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-4 mb-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
                <Input
                  placeholder="Search by student or assessment..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-[#e5e8e8]"
                />
              </div>
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-[#53b7aa]' : ''}
              >
                All
              </Button>
            </div>
          </div>

          {/* Submissions */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
            <div className="p-4 border-b border-[#e5e8e8]">
              <h2 className="font-semibold text-[#404541]">{filteredSubmissions.length} Submissions</h2>
            </div>
            <div className="divide-y divide-[#e5e8e8]">
              {filteredSubmissions.map((submission) => (
                <div
                  key={submission.id}
                  className="p-4 hover:bg-[#f8fbfb] transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedSubmission(submission);
                    setScore(submission.score?.toString() || '');
                    setFeedback(submission.feedback || '');
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        {getTypeIcon(submission.assessmentType)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#404541]">{submission.assessmentTitle}</h3>
                          {getTypeBadge(submission.assessmentType)}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-[#5a5d5b]">
                          <span className="flex items-center gap-1">
                            <User size={14} />
                            {submission.studentName}
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen size={14} />
                            {submission.moduleName}
                          </span>
                        </div>
                        <p className="text-xs text-[#9a9da0] mt-1">
                          Submitted: {formatDateTime(submission.submittedAt)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {submission.status === 'graded' ? (
                        <div>
                          <p className="text-2xl font-bold text-green-600">{submission.score}/{submission.maxScore}</p>
                          <Badge className="bg-green-100 text-green-700">Graded</Badge>
                        </div>
                      ) : (
                        <div>
                          <p className="text-lg font-semibold text-[#9a9da0]">/{submission.maxScore}</p>
                          <Badge className="bg-orange-100 text-orange-700">Pending</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Grading Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedSubmission(null)}>
          <div className="bg-white rounded-xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#e5e8e8]">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#404541]">Grade Assessment</h2>
                  <p className="text-[#9a9da0]">{selectedSubmission.studentName}</p>
                </div>
                <button onClick={() => setSelectedSubmission(null)}>
                  <X size={24} className="text-[#9a9da0]" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="bg-[#f8fbfb] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  {getTypeIcon(selectedSubmission.assessmentType)}
                  <div>
                    <p className="font-semibold text-[#404541]">{selectedSubmission.assessmentTitle}</p>
                    <p className="text-sm text-[#9a9da0]">{selectedSubmission.moduleName}</p>
                  </div>
                </div>
                {getTypeBadge(selectedSubmission.assessmentType)}
              </div>

              <div className="mb-4">
                <label className="block font-semibold text-[#404541] mb-2">
                  Score (max: {selectedSubmission.maxScore})
                </label>
                <Input
                  type="number"
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  placeholder={`0 - ${selectedSubmission.maxScore}`}
                  min="0"
                  max={selectedSubmission.maxScore}
                  className="border-[#e5e8e8]"
                />
              </div>

              <div className="mb-6">
                <label className="block font-semibold text-[#404541] mb-2">Feedback</label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Provide feedback..."
                  className="w-full p-3 border border-[#e5e8e8] rounded-lg min-h-[100px]"
                />
              </div>

              <Button onClick={handleGrade} className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                <Save size={16} className="mr-2" />
                Save Grade
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
