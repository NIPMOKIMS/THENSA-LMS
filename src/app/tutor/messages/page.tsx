'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MessageSquare, Mail, Send, Search, User, Clock, X, Plus } from 'lucide-react';
import { mockTutorMessages, mockStudents, TutorMessage, formatDateTime } from '@/lib/tutorData';

export default function TutorMessagesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState<TutorMessage[]>(mockTutorMessages);
  const [selectedMessage, setSelectedMessage] = useState<TutorMessage | null>(null);
  const [replyText, setReplyText] = useState('');
  const [showCompose, setShowCompose] = useState(false);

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

  const unreadCount = messages.filter(m => !m.isRead).length;

  const handleMarkRead = (id: string) => {
    setMessages(messages.map(m => m.id === id ? { ...m, isRead: true } : m));
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="flex items-center justify-between ml-14 md:ml-0">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Messages</h1>
                <p className="text-[#9a9da0] mt-1">{unreadCount} unread messages</p>
              </div>
              <Button onClick={() => setShowCompose(true)} className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                <Plus size={16} className="mr-2" />
                New Message
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
            <div className="p-4 border-b border-[#e5e8e8]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
                <Input placeholder="Search messages..." className="pl-10 border-[#e5e8e8]" />
              </div>
            </div>
            <div className="divide-y divide-[#e5e8e8]">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`p-4 cursor-pointer transition-colors ${!message.isRead ? 'bg-[#a6b836]/5' : 'hover:bg-[#f8fbfb]'}`}
                  onClick={() => { setSelectedMessage(message); handleMarkRead(message.id); }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold">
                      {message.fromName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className={`font-medium text-[#404541] ${!message.isRead ? 'font-semibold' : ''}`}>
                          {message.fromName}
                        </p>
                        <span className="text-xs text-[#9a9da0]">{formatDateTime(message.sentAt)}</span>
                      </div>
                      <p className={`text-sm ${!message.isRead ? 'text-[#404541] font-medium' : 'text-[#5a5d5b]'}`}>
                        {message.subject}
                      </p>
                      <p className="text-sm text-[#9a9da0] truncate mt-1">{message.message}</p>
                    </div>
                    {!message.isRead && <div className="w-2 h-2 bg-[#a6b836] rounded-full mt-2"></div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedMessage(null)}>
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#e5e8e8]">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#53b7aa] text-white rounded-full flex items-center justify-center font-semibold">
                    {selectedMessage.fromName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-[#404541]">{selectedMessage.fromName}</p>
                    <p className="text-sm text-[#9a9da0]">{formatDateTime(selectedMessage.sentAt)}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedMessage(null)}><X size={24} className="text-[#9a9da0]" /></button>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-[#404541] mb-4">{selectedMessage.subject}</h3>
              <p className="text-[#5a5d5b] whitespace-pre-wrap">{selectedMessage.message}</p>
              <div className="mt-6 pt-6 border-t border-[#e5e8e8]">
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your reply..."
                  className="w-full p-3 border border-[#e5e8e8] rounded-lg min-h-[100px]"
                />
                <Button className="mt-3 bg-[#53b7aa] hover:bg-[#53b7aa]/90 text-white">
                  <Send size={16} className="mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
