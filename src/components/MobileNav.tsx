'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  ClipboardList,
  Upload,
  Calendar,
  CalendarDays,
  Award,
  User,
  Settings,
  Menu,
  X,
  LogOut
} from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: string | number;
}

const navItems: NavItem[] = [
  { icon: <LayoutDashboard size={20} />, label: 'Dashboard', href: '/dashboard' },
  { icon: <BookOpen size={20} />, label: 'Modules', href: '/modules' },
  { icon: <CalendarDays size={20} />, label: 'Class Timetable', href: '/calendar' },
  { icon: <MessageSquare size={20} />, label: 'Discussions', href: '/discussions', badge: 3 },
  { icon: <ClipboardList size={20} />, label: 'Assessments', href: '/assessments' },
  { icon: <Upload size={20} />, label: 'Evidence Uploads', href: '/evidence' },
  { icon: <Calendar size={20} />, label: 'Attendance', href: '/attendance' },
  { icon: <Award size={20} />, label: 'Certificates', href: '/certificates' },
  { icon: <User size={20} />, label: 'Profile', href: '/profile' }
];

export function MobileNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    router.push('/login');
  };

  const handleNavClick = (href: string) => {
    router.push(href);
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

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <aside
        className={cn(
          'md:hidden fixed top-0 left-0 h-screen w-64 bg-white border-r border-[#e5e8e8] flex flex-col z-50 transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Close Button */}
        <div className="flex items-center justify-end p-6 border-b border-[#e5e8e8]">
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-[#f8fbfb] rounded-lg transition-colors"
          >
            <X size={24} className="text-[#404541]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <p className="text-xs font-semibold text-[#9a9da0] uppercase tracking-wider mb-3 px-4">Main Menu</p>
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));
              return (
                <li key={item.href}>
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#a6b836] text-white'
                        : 'text-[#404541] hover:bg-[#f8fbfb]'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon}
                      <span>{item.label}</span>
                    </div>
                    {item.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          'text-xs',
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-[#53b7aa] text-white'
                        )}
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Settings & Logout */}
        <div className="p-4 border-t border-[#e5e8e8] space-y-2">
          <button
            onClick={() => setIsOpen(false)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#404541] hover:bg-[#f8fbfb] transition-colors"
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
