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
  Clock,
  CheckCircle,
  PlayCircle,
  Lock,
  ChevronRight,
  Filter
} from 'lucide-react';
import { mockModules, mockLearnerProfile, calculateOverallProgress } from '@/lib/learnerData';

export default function ModulesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [filter, setFilter] = useState<'all' | 'completed' | 'in-progress' | 'not-started'>('all');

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

  const filteredModules = filter === 'all'
    ? mockModules
    : mockModules.filter(m => m.status === filter);

  const overallProgress = calculateOverallProgress(mockModules);

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">My Modules</h1>
              <p className="text-[#9a9da0] mt-1">{mockLearnerProfile.enrolledProgramme}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Progress Overview */}
          <div className="bg-white rounded-xl border border-[#e5e8e8] p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#404541]">Programme Progress</h2>
                <p className="text-sm text-[#9a9da0]">
                  {mockModules.filter(m => m.status === 'completed').length} of {mockModules.length} modules completed
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-48">
                  <Progress value={overallProgress} className="h-3" />
                </div>
                <span className="text-2xl font-bold text-[#a6b836]">{overallProgress}%</span>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { value: 'all', label: 'All Modules' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'completed', label: 'Completed' },
              { value: 'not-started', label: 'Not Started' }
            ].map((tab) => (
              <Button
                key={tab.value}
                variant={filter === tab.value ? 'default' : 'outline'}
                onClick={() => setFilter(tab.value as typeof filter)}
                className={filter === tab.value
                  ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                  : 'border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]'
                }
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Modules Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((module) => (
              <div
                key={module.id}
                onClick={() => router.push(`/modules/${module.id}`)}
                className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
              >
                {/* Module Header */}
                <div className={`p-4 ${
                  module.status === 'completed' ? 'bg-green-50' :
                  module.status === 'in-progress' ? 'bg-orange-50' :
                  'bg-gray-50'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={
                      module.status === 'completed' ? 'bg-green-600 text-white' :
                      module.status === 'in-progress' ? 'bg-orange-600 text-white' :
                      'bg-gray-400 text-white'
                    }>
                      {module.status === 'completed' ? 'Completed' :
                       module.status === 'in-progress' ? 'In Progress' :
                       'Not Started'}
                    </Badge>
                    <span className="text-sm font-medium text-[#404541]">Module {module.number}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {module.status === 'completed' ? (
                      <CheckCircle className="text-green-600" size={24} />
                    ) : module.status === 'in-progress' ? (
                      <PlayCircle className="text-orange-600" size={24} />
                    ) : (
                      <Lock className="text-gray-400" size={24} />
                    )}
                    <h3 className="font-semibold text-[#404541] line-clamp-2">{module.title}</h3>
                  </div>
                </div>

                {/* Module Body */}
                <div className="p-4">
                  <p className="text-sm text-[#5a5d5b] mb-4 line-clamp-2">{module.description}</p>

                  <div className="flex items-center gap-4 text-sm text-[#9a9da0] mb-4">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen size={14} />
                      <span>{module.totalLessons} lessons</span>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-[#5a5d5b]">Progress</span>
                      <span className="font-medium text-[#404541]">{module.progress}%</span>
                    </div>
                    <Progress value={module.progress} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#e5e8e8]">
                    <span className="text-sm text-[#9a9da0]">
                      {module.completedLessons}/{module.totalLessons} lessons
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[#a6b836] group-hover:bg-[#a6b836]/10"
                    >
                      {module.status === 'completed' ? 'Review' :
                       module.status === 'in-progress' ? 'Continue' :
                       'Start'} <ChevronRight size={16} className="ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredModules.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-[#e5e8e8]">
              <BookOpen className="mx-auto text-[#9a9da0] mb-4" size={48} />
              <h3 className="text-lg font-semibold text-[#404541] mb-2">No modules found</h3>
              <p className="text-[#9a9da0]">No modules match the selected filter.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
