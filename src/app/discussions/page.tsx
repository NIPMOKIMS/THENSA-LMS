'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MessageSquare, Search, Plus, Clock } from 'lucide-react';
import { mockModules } from '@/lib/learnerData';

export default function DiscussionsPage() {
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

  const allDiscussions = mockModules.flatMap(m =>
    m.discussions.map(d => ({ ...d, moduleName: m.title, moduleId: m.id }))
  );

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Discussions</h1>
                <p className="text-[#9a9da0] mt-1">Engage with your peers and instructors</p>
              </div>
              <Button className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                <Plus size={16} className="mr-2" />
                New Topic
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
            <Input placeholder="Search discussions..." className="pl-10 border-[#e5e8e8] bg-white" />
          </div>

          <div className="space-y-4">
            {allDiscussions.length > 0 ? (
              allDiscussions.map((discussion) => (
                <div
                  key={discussion.id}
                  className={`bg-white rounded-xl border p-6 hover:shadow-md transition-shadow cursor-pointer ${
                    discussion.isNew ? 'border-[#a6b836]' : 'border-[#e5e8e8]'
                  }`}
                  onClick={() => router.push(`/modules/${discussion.moduleId}`)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold">
                      {discussion.authorInitials}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-[#404541]">{discussion.title}</h3>
                        {discussion.isNew && <Badge className="bg-[#a6b836] text-white text-xs">New</Badge>}
                      </div>
                      <p className="text-sm text-[#9a9da0] mb-2">
                        Posted by {discussion.author} in <span className="text-[#53b7aa]">{discussion.moduleName}</span>
                      </p>
                      <div className="flex items-center gap-4 text-sm text-[#9a9da0]">
                        <span className="flex items-center gap-1">
                          <MessageSquare size={14} />
                          {discussion.replies} replies
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {new Date(discussion.date).toLocaleDateString('en-ZA')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-[#e5e8e8]">
                <MessageSquare className="mx-auto text-[#9a9da0] mb-4" size={48} />
                <h3 className="text-lg font-semibold text-[#404541] mb-2">No discussions yet</h3>
                <p className="text-[#9a9da0]">Start a new topic to engage with your peers!</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
