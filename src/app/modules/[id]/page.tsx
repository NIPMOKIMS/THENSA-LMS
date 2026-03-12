'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  CheckCircle,
  FileText,
  Video,
  Presentation,
  MessageSquare,
  ClipboardList,
  Upload,
  Download,
  ChevronRight,
  Target,
  Play,
  File,
  ExternalLink
} from 'lucide-react';
import { mockModules } from '@/lib/learnerData';

export default function ModuleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const moduleId = params.id as string;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'resources' | 'discussions' | 'assessments' | 'evidence'>('overview');

  const currentModule = mockModules.find(m => m.id === moduleId);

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

  if (!currentModule) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fbfb]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-[#404541]">Module not found</h1>
          <Button onClick={() => router.push('/modules')} className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
            Back to Modules
          </Button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BookOpen size={16} /> },
    { id: 'resources', label: 'Resources', icon: <FileText size={16} /> },
    { id: 'discussions', label: 'Discussions', icon: <MessageSquare size={16} />, badge: currentModule.discussions.filter(d => d.isNew).length },
    { id: 'assessments', label: 'Assessments', icon: <ClipboardList size={16} /> },
    { id: 'evidence', label: 'Evidence Upload', icon: <Upload size={16} /> }
  ];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="text-red-500" size={20} />;
      case 'slides': return <Presentation className="text-orange-500" size={20} />;
      case 'video': return <Video className="text-purple-500" size={20} />;
      default: return <File className="text-gray-500" size={20} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <Button
              variant="ghost"
              onClick={() => router.push('/modules')}
              className="mb-4 text-[#404541] hover:bg-[#f8fbfb] ml-14 md:ml-0"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Modules
            </Button>

            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 ml-14 md:ml-0">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={
                    currentModule.status === 'completed' ? 'bg-green-600 text-white' :
                    currentModule.status === 'in-progress' ? 'bg-orange-600 text-white' :
                    'bg-gray-400 text-white'
                  }>
                    {currentModule.status === 'completed' ? 'Completed' :
                     currentModule.status === 'in-progress' ? 'In Progress' :
                     'Not Started'}
                  </Badge>
                  <span className="text-sm text-[#9a9da0]">Module {currentModule.number}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541] mb-2">
                  {currentModule.title}
                </h1>
                <p className="text-[#5a5d5b]">{currentModule.description}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-[#9a9da0]">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{currentModule.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen size={14} />
                    <span>{currentModule.totalLessons} lessons</span>
                  </div>
                </div>
              </div>

              {/* Progress Card */}
              <div className="bg-[#f8fbfb] rounded-xl p-4 lg:w-64">
                <p className="text-sm text-[#9a9da0] mb-2">Module Progress</p>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-[#a6b836]">{currentModule.progress}%</span>
                  <span className="text-sm text-[#5a5d5b]">{currentModule.completedLessons}/{currentModule.totalLessons} lessons</span>
                </div>
                <Progress value={currentModule.progress} className="h-3" />
                {currentModule.status !== 'completed' && (
                  <Button className="w-full mt-4 bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                    <Play size={16} className="mr-2" />
                    {currentModule.status === 'in-progress' ? 'Continue Learning' : 'Start Module'}
                  </Button>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mt-6 overflow-x-auto ml-14 md:ml-0">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-t-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#a6b836] text-white'
                      : 'text-[#5a5d5b] hover:bg-[#f8fbfb]'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {tab.badge && tab.badge > 0 && (
                    <Badge className="bg-red-500 text-white text-xs ml-1">{tab.badge}</Badge>
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Learning Outcomes */}
                <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                  <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                    <Target className="text-[#a6b836]" size={20} />
                    Learning Outcomes
                  </h2>
                  <ul className="space-y-3">
                    {currentModule.learningOutcomes.map((outcome, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="text-[#53b7aa] flex-shrink-0 mt-0.5" size={18} />
                        <span className="text-[#5a5d5b]">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Progress Checklist */}
                <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                  <h2 className="text-lg font-semibold text-[#404541] mb-4">Progress Checklist</h2>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                      <CheckCircle className={currentModule.completedLessons > 0 ? 'text-green-600' : 'text-gray-300'} size={20} />
                      <span className={currentModule.completedLessons > 0 ? 'text-[#404541]' : 'text-[#9a9da0]'}>
                        Complete all lessons ({currentModule.completedLessons}/{currentModule.totalLessons})
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                      <CheckCircle className={currentModule.assessments.some(a => a.status === 'graded') ? 'text-green-600' : 'text-gray-300'} size={20} />
                      <span className={currentModule.assessments.some(a => a.status === 'graded') ? 'text-[#404541]' : 'text-[#9a9da0]'}>
                        Complete assessments ({currentModule.assessments.filter(a => a.status === 'graded').length}/{currentModule.assessments.length})
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                      <CheckCircle className={currentModule.evidenceUploaded ? 'text-green-600' : 'text-gray-300'} size={20} />
                      <span className={currentModule.evidenceUploaded ? 'text-[#404541]' : 'text-[#9a9da0]'}>
                        Upload required evidence
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                  <h3 className="font-semibold text-[#404541] mb-4">Quick Actions</h3>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#e5e8e8] text-[#404541]"
                      onClick={() => setActiveTab('resources')}
                    >
                      <FileText size={16} className="mr-2" />
                      View Resources ({currentModule.resources.length})
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#e5e8e8] text-[#404541]"
                      onClick={() => setActiveTab('assessments')}
                    >
                      <ClipboardList size={16} className="mr-2" />
                      View Assessments ({currentModule.assessments.length})
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#e5e8e8] text-[#404541]"
                      onClick={() => setActiveTab('discussions')}
                    >
                      <MessageSquare size={16} className="mr-2" />
                      Join Discussion ({currentModule.discussions.length})
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === 'resources' && (
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-6">Module Resources</h2>
              <div className="space-y-4">
                {currentModule.resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-4 bg-[#f8fbfb] rounded-lg hover:bg-[#e5e8e8]/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                        {getResourceIcon(resource.type)}
                      </div>
                      <div>
                        <p className="font-medium text-[#404541]">{resource.title}</p>
                        <p className="text-sm text-[#9a9da0]">
                          {resource.type.toUpperCase()} {resource.size && `• ${resource.size}`} {resource.duration && `• ${resource.duration}`}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" className="border-[#e5e8e8]">
                      {resource.type === 'video' ? (
                        <>
                          <Play size={16} className="mr-2" />
                          Watch
                        </>
                      ) : (
                        <>
                          <Download size={16} className="mr-2" />
                          Download
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Discussions Tab */}
          {activeTab === 'discussions' && (
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#404541]">Discussion Board</h2>
                <Button className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                  New Topic
                </Button>
              </div>
              {currentModule.discussions.length > 0 ? (
                <div className="space-y-4">
                  {currentModule.discussions.map((discussion) => (
                    <div
                      key={discussion.id}
                      className={`p-4 rounded-lg border ${discussion.isNew ? 'border-[#a6b836] bg-[#a6b836]/5' : 'border-[#e5e8e8]'} hover:shadow-md transition-shadow cursor-pointer`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold text-sm">
                            {discussion.authorInitials}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-[#404541]">{discussion.title}</p>
                              {discussion.isNew && (
                                <Badge className="bg-[#a6b836] text-white text-xs">New</Badge>
                              )}
                            </div>
                            <p className="text-sm text-[#9a9da0]">
                              Posted by {discussion.author} • {new Date(discussion.date).toLocaleDateString('en-ZA')}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-[#404541]">{discussion.replies} replies</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageSquare className="mx-auto text-[#9a9da0] mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-[#404541] mb-2">No discussions yet</h3>
                  <p className="text-[#9a9da0]">Be the first to start a discussion!</p>
                </div>
              )}
            </div>
          )}

          {/* Assessments Tab */}
          {activeTab === 'assessments' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                <h2 className="text-lg font-semibold text-[#404541] mb-6">Module Assessments</h2>
                <div className="space-y-4">
                  {currentModule.assessments.map((assessment) => (
                    <div
                      key={assessment.id}
                      className="flex items-center justify-between p-4 bg-[#f8fbfb] rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          assessment.type === 'quiz' ? 'bg-purple-100' : 'bg-orange-100'
                        }`}>
                          <ClipboardList className={assessment.type === 'quiz' ? 'text-purple-600' : 'text-orange-600'} size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-[#404541]">{assessment.title}</p>
                          <p className="text-sm text-[#9a9da0]">
                            {assessment.type === 'quiz' ? 'Quiz' : 'Assignment'} • Due: {new Date(assessment.dueDate).toLocaleDateString('en-ZA')}
                          </p>
                          {assessment.status === 'graded' && (
                            <p className="text-sm text-green-600 font-medium">
                              Score: {assessment.score}/{assessment.maxScore}
                            </p>
                          )}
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
                          variant="outline"
                          className="border-[#e5e8e8]"
                          disabled={assessment.status === 'graded'}
                        >
                          {assessment.status === 'graded' ? 'View Results' :
                           assessment.status === 'not-started' ? 'Start' :
                           'Continue'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Evidence Upload Tab */}
          {activeTab === 'evidence' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                <h2 className="text-lg font-semibold text-[#404541] mb-2">Evidence Upload</h2>
                <p className="text-[#5a5d5b] mb-6">
                  Upload evidence of your practical application of skills learned in this currentModule.
                </p>

                {/* Upload Box */}
                <div className="border-2 border-dashed border-[#e5e8e8] rounded-xl p-8 text-center mb-6 hover:border-[#a6b836] transition-colors">
                  <Upload className="mx-auto text-[#9a9da0] mb-4" size={48} />
                  <h3 className="font-semibold text-[#404541] mb-2">Drag and drop files here</h3>
                  <p className="text-sm text-[#9a9da0] mb-4">or click to browse your computer</p>
                  <Button className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                    Select Files
                  </Button>
                  <p className="text-xs text-[#9a9da0] mt-4">
                    Accepted formats: PDF, DOCX, JPG, PNG (Max 10MB per file)
                  </p>
                </div>

                {/* Upload Status */}
                <div className="flex items-center gap-3 p-4 rounded-lg bg-[#f8fbfb]">
                  {currentModule.evidenceUploaded ? (
                    <>
                      <CheckCircle className="text-green-600" size={24} />
                      <div>
                        <p className="font-medium text-[#404541]">Evidence Uploaded</p>
                        <p className="text-sm text-[#9a9da0]">Your evidence has been submitted and approved.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="text-orange-600" size={24} />
                      <div>
                        <p className="font-medium text-[#404541]">Evidence Required</p>
                        <p className="text-sm text-orange-600">Please upload your evidence to complete this currentModule.</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
