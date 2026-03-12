'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bell, HelpCircle, Search, LogOut } from 'lucide-react';

export function Header() {
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-10 bg-white border-b border-[#e5e8e8]">
      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
        <div className="flex items-center justify-between mb-4 ml-14 md:ml-0">
          <div className="flex-1 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#404541] mb-2">My courses</h1>
            <p className="text-sm sm:text-base text-[#9a9da0] hidden sm:block">
              Keep growing your skills—your next milestone is just a lesson away!
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#f8fbfb] rounded-lg transition-colors">
              <Bell size={20} className="text-[#404541]" />
            </button>
            <button className="p-2 hover:bg-[#f8fbfb] rounded-lg transition-colors">
              <HelpCircle size={20} className="text-[#404541]" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="focus:outline-none"
              >
                <Avatar className="bg-[#a6b836] text-white cursor-pointer hover:ring-2 hover:ring-[#53b7aa] transition-all">
                  <AvatarFallback>KM</AvatarFallback>
                </Avatar>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#e5e8e8] py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-[#404541] hover:bg-[#f8fbfb] flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
          <Input
            placeholder="Search courses"
            className="pl-10 bg-[#f8fbfb] border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
          />
        </div>
      </div>
    </header>
  );
}
