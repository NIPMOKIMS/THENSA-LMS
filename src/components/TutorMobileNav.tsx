'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  X,
  LayoutDashboard,
  Users,
  FileCheck,
  ClipboardList,
  Calendar,
  MessageSquare,
  BarChart3,
  UserCircle,
  LogOut,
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

export function TutorMobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    router.push('/login');
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-white rounded-lg shadow-md border border-[#e5e8e8]"
      >
        <Menu size={24} className="text-[#404541]" />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-out Menu */}
      <div
        className={`md:hidden fixed inset-y-0 left-0 w-72 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#e5e8e8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#a6b836] to-[#53b7aa] rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div>
              <span className="text-lg font-bold text-[#404541]">DSTI-THENSA</span>
              <p className="text-xs text-[#53b7aa]">Tutor Portal</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-[#f8fbfb] rounded-lg"
          >
            <X size={24} className="text-[#404541]" />
          </button>
        </div>

        {/* Tutor Info */}
        <div className="p-4 bg-[#f8fbfb] border-b border-[#e5e8e8]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#a6b836] text-white rounded-full flex items-center justify-center font-semibold text-lg">
              {mockTutorProfile.avatarInitials}
            </div>
            <div>
              <p className="font-semibold text-[#404541]">{mockTutorProfile.fullName}</p>
              <p className="text-sm text-[#9a9da0] capitalize">{mockTutorProfile.role.replace('-', ' ')}</p>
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
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#a6b836] text-white'
                      : 'text-[#5a5d5b] hover:bg-[#f8fbfb] hover:text-[#404541]'
                  }`}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-[#e5e8e8] space-y-1">
            <Link
              href="/tutor/profile"
              onClick={() => setIsOpen(false)}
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
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
