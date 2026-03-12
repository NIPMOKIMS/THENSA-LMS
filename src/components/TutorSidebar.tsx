'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FileCheck,
  ClipboardList,
  Calendar,
  MessageSquare,
  BarChart3,
  UserCircle,
  LogOut,
  ChevronRight,
  CheckSquare,
  GraduationCap
} from 'lucide-react';
import { mockTutorProfile } from '@/lib/tutorData';

const tutorNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/tutor/dashboard' },
  { icon: Users, label: 'Students', href: '/tutor/students' },
  { icon: FileCheck, label: 'Evidence Review', href: '/tutor/evidence' },
  { icon: ClipboardList, label: 'Assessments', href: '/tutor/assessments' },
  { icon: CheckSquare, label: 'Attendance', href: '/tutor/attendance' },
  { icon: Calendar, label: 'Calendar', href: '/tutor/calendar' },
  { icon: MessageSquare, label: 'Messages', href: '/tutor/messages' },
  { icon: BarChart3, label: 'Reports', href: '/tutor/reports' },
];

export function TutorSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    router.push('/login');
  };

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white border-r border-[#e5e8e8] min-h-screen sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-[#e5e8e8]">
        <Link href="/tutor/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#a6b836] to-[#53b7aa] rounded-lg flex items-center justify-center">
            <GraduationCap className="text-white" size={24} />
          </div>
          <div>
            <span className="text-xl font-bold text-[#404541]">DSTI-THENSA</span>
            <p className="text-xs text-[#53b7aa] font-medium">Tutor Portal</p>
          </div>
        </Link>
      </div>

      {/* Tutor Profile Summary */}
      <div className="p-4 border-b border-[#e5e8e8] bg-[#f8fbfb]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#a6b836] text-white rounded-full flex items-center justify-center font-semibold">
            {mockTutorProfile.avatarInitials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-[#404541] truncate">{mockTutorProfile.fullName}</p>
            <p className="text-xs text-[#9a9da0] capitalize">{mockTutorProfile.role.replace('-', ' ')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-1">
          {tutorNavItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group ${
                  isActive
                    ? 'bg-[#a6b836] text-white'
                    : 'text-[#5a5d5b] hover:bg-[#f8fbfb] hover:text-[#404541]'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {isActive && <ChevronRight size={16} className="ml-auto" />}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-[#e5e8e8]">
        <Link
          href="/tutor/profile"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            pathname === '/tutor/profile'
              ? 'bg-[#a6b836] text-white'
              : 'text-[#5a5d5b] hover:bg-[#f8fbfb] hover:text-[#404541]'
          }`}
        >
          <UserCircle size={20} />
          <span className="font-medium">My Profile</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors mt-1"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
