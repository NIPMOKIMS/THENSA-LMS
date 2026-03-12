'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Lock,
  FileText,
  PenTool,
  GraduationCap,
  ChevronRight,
  Play
} from 'lucide-react';
import { mockModules, mockSummativeExams, mockDeadlines } from '@/lib/learnerData';

export default function AssessmentsPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'formative' | 'summative'>('formative');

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

  // Get all formative assessments
  const formativeAssessments = mockModules.flatMap(m =>
    m.assessments
      .filter(a => a.assessmentCategory === 'formative')
      .map(a => ({ ...a, moduleName: m.title, moduleId: m.id, moduleNumber: m.number }))
  );

  // Get all summative exams
  const summativeExams = mockSummativeExams.map(exam => ({
    ...exam,
    moduleNumber: mockModules.find(m => m.id === exam.moduleId)?.number || 0
  }));

  const completedFormative = formativeAssessments.filter(a => a.status === 'graded').length;
  const totalFormative = formativeAssessments.length;
  const completedExams = summativeExams.filter(e => e.status === 'graded').length;
  const totalExams = summativeExams.length;

  const getAssessmentIcon = (type: string) => {
    switch (type) {
      case 'quiz': return <ClipboardList className="text-purple-600" size={20} />;
      case 'assignment': return <FileText className="text-orange-600" size={20} />;
      case 'essay': return <PenTool className="text-blue-600" size={20} />;
      default: return <ClipboardList className="text-gray-600" size={20} />;
    }
  };

  const getAssessmentColor = (type: string) => {
    switch (type) {
      case 'quiz': return 'bg-purple-100';
      case 'assignment': return 'bg-orange-100';
      case 'essay': return 'bg-blue-100';
      default: return 'bg-gray-100';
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
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Assessment & Certification</h1>
              <p className="text-[#9a9da0] mt-1">Track your quizzes, assignments, essays, and final exams</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#a6b836]/10 rounded-lg flex items-center justify-center">
                    <ClipboardList className="text-[#a6b836]" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-[#9a9da0]">Formative Assessments</p>
                    <p className="text-xl font-bold text-[#404541]">{completedFormative}/{totalFormative}</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#a6b836]">{Math.round((completedFormative/totalFormative)*100)}%</span>
              </div>
              <Progress value={(completedFormative/totalFormative)*100} className="h-2" />
              <p className="text-xs text-[#9a9da0] mt-2">Quizzes, assignments, and essays within modules</p>
            </div>

            <div className="bg-white rounded-xl border border-[#e5e8e8] p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#53b7aa]/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="text-[#53b7aa]" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-[#9a9da0]">Summative Exams</p>
                    <p className="text-xl font-bold text-[#404541]">{completedExams}/{totalExams}</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-[#53b7aa]">{Math.round((completedExams/totalExams)*100)}%</span>
              </div>
              <Progress value={(completedExams/totalExams)*100} className="h-2" />
              <p className="text-xs text-[#9a9da0] mt-2">Final exams activated upon module completion</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <Button
              variant={activeTab === 'formative' ? 'default' : 'outline'}
              onClick={() => setActiveTab('formative')}
              className={activeTab === 'formative'
                ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
              }
            >
              <ClipboardList size={16} className="mr-2" />
              Formative ({totalFormative})
            </Button>
            <Button
              variant={activeTab === 'summative' ? 'default' : 'outline'}
              onClick={() => setActiveTab('summative')}
              className={activeTab === 'summative'
                ? 'bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white'
                : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
              }
            >
              <GraduationCap size={16} className="mr-2" />
              Summative Exams ({totalExams})
            </Button>
          </div>

          {/* Formative Assessments */}
          {activeTab === 'formative' && (
            <div className="space-y-4">
              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8] mb-4">
                <p className="text-sm text-[#5a5d5b]">
                  <strong>Formative assessments</strong> include quizzes, short essays, and assignments within each module.
                  These help you build knowledge progressively and prepare for the final examination.
                </p>
              </div>

              {formativeAssessments.map((assessment) => (
                <div
                  key={assessment.id}
                  className="bg-white rounded-xl border border-[#e5e8e8] p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getAssessmentColor(assessment.type)}`}>
                        {getAssessmentIcon(assessment.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#404541]">{assessment.title}</h3>
                          <Badge className={
                            assessment.type === 'quiz' ? 'bg-purple-100 text-purple-700' :
                            assessment.type === 'assignment' ? 'bg-orange-100 text-orange-700' :
                            'bg-blue-100 text-blue-700'
                          }>
                            {assessment.type.charAt(0).toUpperCase() + assessment.type.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-sm text-[#9a9da0]">Module {assessment.moduleNumber}: {assessment.moduleName}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-[#9a9da0]">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            Due: {new Date(assessment.dueDate).toLocaleDateString('en-ZA')}
                          </span>
                          {assessment.passingScore && (
                            <span>Passing: {assessment.passingScore}%</span>
                          )}
                          {assessment.status === 'graded' && assessment.score !== undefined && (
                            <span className="flex items-center gap-1 text-green-600 font-medium">
                              <CheckCircle size={14} />
                              Score: {assessment.score}/{assessment.maxScore}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={
                        assessment.status === 'graded' ? 'bg-green-100 text-green-700' :
                        assessment.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                        assessment.status === 'in-progress' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-600'
                      }>
                        {assessment.status === 'graded' ? 'Graded' :
                         assessment.status === 'submitted' ? 'Submitted' :
                         assessment.status === 'in-progress' ? 'In Progress' :
                         'Not Started'}
                      </Badge>
                      <Button
                        className={assessment.status === 'graded'
                          ? 'bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white'
                          : 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                        }
                        size="sm"
                      >
                        {assessment.status === 'graded' ? 'Review' :
                         assessment.status === 'not-started' ? 'Start' :
                         'Continue'}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Summative Exams */}
          {activeTab === 'summative' && (
            <div className="space-y-4">
              <div className="bg-[#53b7aa]/10 rounded-lg p-4 border border-[#53b7aa]/20 mb-4">
                <p className="text-sm text-[#5a5d5b]">
                  <strong>Summative exams</strong> are final assessments activated by the administrator upon module completion.
                  You must complete all formative assessments and lessons to unlock each exam. A passing score of 70% is required.
                </p>
              </div>

              {summativeExams.map((exam) => (
                <div
                  key={exam.id}
                  className={`bg-white rounded-xl border p-5 transition-shadow ${
                    exam.status === 'locked' ? 'border-[#e5e8e8] opacity-75' : 'border-[#53b7aa] hover:shadow-md'
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        exam.status === 'locked' ? 'bg-gray-100' :
                        exam.status === 'graded' ? 'bg-green-100' :
                        'bg-[#53b7aa]/10'
                      }`}>
                        {exam.status === 'locked' ? (
                          <Lock className="text-gray-400" size={24} />
                        ) : exam.status === 'graded' ? (
                          <CheckCircle className="text-green-600" size={24} />
                        ) : (
                          <GraduationCap className="text-[#53b7aa]" size={24} />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#404541]">{exam.title}</h3>
                          <Badge className={
                            exam.status === 'graded' ? 'bg-green-600 text-white' :
                            exam.status === 'locked' ? 'bg-gray-400 text-white' :
                            'bg-[#53b7aa] text-white'
                          }>
                            {exam.status === 'graded' ? 'Completed' :
                             exam.status === 'locked' ? 'Locked' :
                             exam.status === 'unlocked' ? 'Ready' :
                             'In Progress'}
                          </Badge>
                        </div>
                        <p className="text-sm text-[#9a9da0]">Module {exam.moduleNumber}: {exam.moduleName}</p>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[#9a9da0]">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {exam.duration}
                          </span>
                          <span>{exam.totalQuestions} questions</span>
                          <span>Passing: {exam.passingScore}%</span>
                          {exam.dueDate && (
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              Due: {new Date(exam.dueDate).toLocaleDateString('en-ZA')}
                            </span>
                          )}
                        </div>
                        {exam.status === 'graded' && exam.score !== undefined && (
                          <div className="mt-3 p-3 bg-green-50 rounded-lg">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-green-700">Your Score</span>
                              <span className="text-xl font-bold text-green-700">{exam.score}%</span>
                            </div>
                            <Progress value={exam.score} className="h-2 mt-2" />
                            <p className="text-xs text-green-600 mt-1">
                              {exam.score >= exam.passingScore ? 'Passed' : 'Failed'} • Attempt {exam.attempts}/{exam.maxAttempts}
                            </p>
                          </div>
                        )}
                        {exam.status === 'locked' && (
                          <p className="text-xs text-orange-600 mt-2 flex items-center gap-1">
                            <AlertCircle size={12} />
                            {exam.instructions}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {exam.status === 'graded' ? (
                        <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                          View Results <ChevronRight size={16} className="ml-1" />
                        </Button>
                      ) : exam.status === 'locked' ? (
                        <Button disabled className="bg-gray-200 text-gray-500 cursor-not-allowed">
                          <Lock size={16} className="mr-2" />
                          Locked
                        </Button>
                      ) : (
                        <Button className="bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white">
                          <Play size={16} className="mr-2" />
                          Start Exam
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
