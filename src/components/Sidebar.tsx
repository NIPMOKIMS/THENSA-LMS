'use client';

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

export function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    router.push('/login');
  };

  const handleNavClick = (href: string) => {
    router.push(href);
  };

  return (
    <aside className="hidden md:flex w-64 bg-white border-r border-[#e5e8e8] flex-col h-screen sticky top-0">
      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto pt-6">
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
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#404541] hover:bg-[#f8fbfb] transition-colors">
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
  );
}
