'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Quiz } from '@/components/Quiz';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { allCourses, courseModules } from '@/lib/data';
import { ArrowLeft, Play, CheckCircle, Clock, Book, FileText, Video, Lock, ArrowRight } from 'lucide-react';

export default function CoursePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.id as string;

  const course = allCourses.find(c => c.id === courseId);
  const modules = courseModules[courseId] || [];

  const [selectedModule, setSelectedModule] = useState(modules[0]);
  const [completedQuizzes, setCompletedQuizzes] = useState<Record<string, boolean>>({});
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

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-[#404541]">Course not found</h1>
          <Button onClick={() => router.push('/')} className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">Back to Dashboard</Button>
        </div>
      </div>
    );
  }

  const handleQuizComplete = (moduleId: string, passed: boolean, score: number) => {
    if (passed) {
      setCompletedQuizzes({
        ...completedQuizzes,
        [moduleId]: true
      });

      const currentIndex = modules.findIndex(m => m.id === moduleId);
      if (currentIndex < modules.length - 1) {
        setSelectedModule(modules[currentIndex + 1]);
      }
    }
  };

  const isModuleLocked = (moduleIndex: number) => {
    if (moduleIndex === 0) return false;
    const previousModule = modules[moduleIndex - 1];
    return previousModule.quiz && !completedQuizzes[previousModule.id];
  };

  const completedModules = modules.filter(m => m.completed).length;
  const totalModules = modules.length;
  const courseProgress = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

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
              onClick={() => router.push('/dashboard')}
              className="mb-4 text-[#404541] hover:bg-[#f8fbfb]"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to Courses
            </Button>

            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-[#53b7aa] text-white">
                    {course.category}
                  </Badge>
                  <Badge className={`font-semibold ${
                    course.deliveryMethod === 'Video' ? 'bg-purple-500 text-white' :
                    course.deliveryMethod === 'Text' ? 'bg-[#a6b836] text-white' :
                    'bg-orange-500 text-white'
                  }`}>
                    {course.deliveryMethod}
                  </Badge>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541] mb-2">
                  {course.title}
                </h1>
                <p className="text-[#9a9da0] mb-4">{course.description}</p>

                <div className="flex items-center gap-6 text-sm text-[#5a5d5b]">
                  <div className="flex items-center gap-2">
                    <Book size={16} />
                    <span>{totalModules} modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} />
                    <span>{completedModules} completed</span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block">
                <div className="text-right mb-2">
                  <span className="text-sm text-[#9a9da0]">Course Progress</span>
                </div>
                <div className="w-48">
                  <Progress value={courseProgress} className="h-3" />
                  <p className="text-sm text-[#5a5d5b] mt-1">{courseProgress}% complete</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Content Display */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg overflow-hidden shadow-md border border-[#e5e8e8]">
                {selectedModule ? (
                  <>
                    {selectedModule.type === 'video' && selectedModule.videoUrl ? (
                      <div className="aspect-video bg-gray-900">
                        <iframe
                          src={selectedModule.videoUrl}
                          title={selectedModule.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <div className="bg-white min-h-[500px] max-h-[700px] overflow-y-auto border-b border-[#e5e8e8]">
                        <div className="max-w-4xl mx-auto px-8 py-10">
                          <div className="prose prose-lg max-w-none
                            prose-headings:font-bold prose-headings:text-[#404541] prose-headings:mb-4 prose-headings:mt-8
                            prose-h1:text-3xl prose-h1:mb-6 prose-h1:mt-0 prose-h1:border-b prose-h1:border-[#a6b836] prose-h1:pb-3
                            prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
                            prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
                            prose-p:text-[#5a5d5b] prose-p:leading-relaxed prose-p:mb-4 prose-p:text-base
                            prose-strong:text-[#404541] prose-strong:font-semibold
                            prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2
                            prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2
                            prose-li:text-[#5a5d5b] prose-li:leading-relaxed prose-li:text-base
                            prose-code:text-[#a6b836] prose-code:bg-[#f8fbfb] prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                            prose-blockquote:border-l-4 prose-blockquote:border-[#a6b836] prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-[#9a9da0]
                          ">
                            <ReactMarkdown
                              components={{
                                h1: ({node, ...props}) => <h1 className="text-3xl font-bold text-[#404541] mb-6 mt-0 border-b-2 border-[#a6b836] pb-3" {...props} />,
                                h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-[#404541] mt-8 mb-4" {...props} />,
                                h3: ({node, ...props}) => <h3 className="text-xl font-bold text-[#404541] mt-6 mb-3" {...props} />,
                                p: ({node, ...props}) => <p className="text-[#5a5d5b] leading-relaxed mb-4 text-base" {...props} />,
                                ul: ({node, ...props}) => <ul className="my-4 list-disc pl-6 space-y-2" {...props} />,
                                ol: ({node, ...props}) => <ol className="my-4 list-decimal pl-6 space-y-2" {...props} />,
                                li: ({node, ...props}) => <li className="text-[#5a5d5b] leading-relaxed text-base" {...props} />,
                                strong: ({node, ...props}) => <strong className="font-semibold text-[#404541]" {...props} />,
                              }}
                            >
                              {selectedModule.textContent || selectedModule.description}
                            </ReactMarkdown>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={selectedModule.type === 'video' ? 'bg-purple-100 text-purple-700' : 'bg-[rgba(166,184,54,0.2)] text-[#8fa02e]'}>
                              {selectedModule.type === 'video' ? <Video size={14} className="mr-1" /> : <FileText size={14} className="mr-1" />}
                              {selectedModule.type === 'video' ? 'Video Module' : 'Text Module'}
                            </Badge>
                          </div>
                          <h2 className="text-xl font-semibold text-[#404541] mb-2">
                            {selectedModule.title}
                          </h2>
                          <div className="flex items-center gap-4 text-sm text-[#9a9da0]">
                            <div className="flex items-center gap-2">
                              <Clock size={16} />
                              <span>{selectedModule.duration}</span>
                            </div>
                            {selectedModule.completed && (
                              <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle size={16} />
                                <span>Completed</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-[#5a5d5b] mb-4">{selectedModule.description}</p>
                    </div>

                    {/* Quiz Section */}
                    {selectedModule.quiz && (
                      <div className="px-6 pb-6">
                        <Quiz
                          quiz={selectedModule.quiz}
                          onComplete={(passed, score) => handleQuizComplete(selectedModule.id, passed, score)}
                          isCompleted={completedQuizzes[selectedModule.id] || false}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="aspect-video bg-[#f8fbfb] flex items-center justify-center">
                    <p className="text-[#9a9da0]">No modules available</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modules List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md border border-[#e5e8e8]">
                <div className="p-4 border-b border-[#e5e8e8]">
                  <h3 className="font-semibold text-[#404541]">Course Content</h3>
                  <p className="text-sm text-[#9a9da0]">{totalModules} modules</p>
                </div>

                <div className="divide-y divide-[#e5e8e8] max-h-[600px] overflow-y-auto">
                  {modules.map((module, index) => {
                    const isLocked = isModuleLocked(index);
                    const quizCompleted = completedQuizzes[module.id];

                    return (
                      <button
                        key={module.id}
                        onClick={() => !isLocked && setSelectedModule(module)}
                        disabled={isLocked}
                        className={`w-full text-left p-4 transition-colors ${
                          isLocked
                            ? 'opacity-50 cursor-not-allowed bg-[#f8fbfb]'
                            : 'hover:bg-[#f8fbfb]'
                        } ${
                          selectedModule?.id === module.id ? 'bg-[rgba(166,184,54,0.1)]' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 mt-1">
                            {isLocked ? (
                              <Lock size={20} className="text-[#9a9da0]" />
                            ) : quizCompleted ? (
                              <CheckCircle size={20} className="text-green-600" />
                            ) : module.completed ? (
                              <CheckCircle size={20} className="text-green-600" />
                            ) : module.type === 'video' ? (
                              <Video size={20} className="text-purple-500" />
                            ) : (
                              <FileText size={20} className="text-[#a6b836]" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium mb-1 ${
                              isLocked ? 'text-[#9a9da0]' : 'text-[#404541]'
                            }`}>
                              {index + 1}. {module.title}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-[#9a9da0]">
                              <Clock size={12} />
                              <span>{module.duration}</span>
                              {module.quiz && (
                                <span className={`ml-2 ${quizCompleted ? 'text-green-600' : ''}`}>
                                  • Quiz {quizCompleted ? '✓' : ''}
                                </span>
                              )}
                              {isLocked && (
                                <Badge variant="outline" className="ml-2 text-xs border-orange-300 text-orange-600">
                                  Locked
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
