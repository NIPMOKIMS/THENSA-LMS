'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TutorSidebar } from '@/components/TutorSidebar';
import { TutorMobileNav } from '@/components/TutorMobileNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { User, Mail, Phone, Building2, Briefcase, GraduationCap, Calendar, Edit2, Save, X, CheckCircle } from 'lucide-react';
import { mockTutorProfile } from '@/lib/tutorData';

export default function TutorProfilePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [profile, setProfile] = useState(mockTutorProfile);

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

  const handleSave = () => {
    setIsEditing(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <TutorMobileNav />
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        {showSuccess && (
          <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
            <CheckCircle size={20} />
            <span>Profile updated successfully!</span>
          </div>
        )}

        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">My Profile</h1>
              <p className="text-[#9a9da0] mt-1">Manage your account information</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-3xl">
            {/* Profile Header */}
            <div className="bg-gradient-to-r from-[#a6b836] to-[#53b7aa] rounded-xl p-6 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-white text-[#a6b836] rounded-full flex items-center justify-center text-2xl font-bold">
                  {profile.avatarInitials}
                </div>
                <div className="text-white">
                  <h2 className="text-2xl font-bold">{profile.fullName}</h2>
                  <p className="text-white/80 capitalize">{profile.role.replace('-', ' ')}</p>
                  <Badge className="mt-2 bg-white/20 text-white">{profile.department}</Badge>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
              <div className="p-4 border-b border-[#e5e8e8] flex items-center justify-between">
                <h3 className="font-semibold text-[#404541]">Profile Information</h3>
                {!isEditing ? (
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Edit2 size={14} className="mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      <X size={14} className="mr-2" />
                      Cancel
                    </Button>
                    <Button size="sm" onClick={handleSave} className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                      <Save size={14} className="mr-2" />
                      Save
                    </Button>
                  </div>
                )}
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Full Name</label>
                  {isEditing ? (
                    <Input defaultValue={profile.fullName} className="border-[#e5e8e8]" />
                  ) : (
                    <p className="text-[#404541] flex items-center gap-2"><User size={16} className="text-[#53b7aa]" />{profile.fullName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Email</label>
                  {isEditing ? (
                    <Input defaultValue={profile.email} className="border-[#e5e8e8]" />
                  ) : (
                    <p className="text-[#404541] flex items-center gap-2"><Mail size={16} className="text-[#53b7aa]" />{profile.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Phone</label>
                  {isEditing ? (
                    <Input defaultValue={profile.contactNumber} className="border-[#e5e8e8]" />
                  ) : (
                    <p className="text-[#404541] flex items-center gap-2"><Phone size={16} className="text-[#53b7aa]" />{profile.contactNumber}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Institution</label>
                  <p className="text-[#404541] flex items-center gap-2"><Building2 size={16} className="text-[#53b7aa]" />{profile.institution}</p>
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Specialization</label>
                  <p className="text-[#404541] flex items-center gap-2"><Briefcase size={16} className="text-[#53b7aa]" />{profile.specialization}</p>
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Qualification</label>
                  <p className="text-[#404541] flex items-center gap-2"><GraduationCap size={16} className="text-[#53b7aa]" />{profile.qualification}</p>
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Joined Date</label>
                  <p className="text-[#404541] flex items-center gap-2"><Calendar size={16} className="text-[#53b7aa]" />{new Date(profile.joinedDate).toLocaleDateString('en-ZA')}</p>
                </div>
                <div>
                  <label className="block text-sm text-[#9a9da0] mb-1">Assigned Cohorts</label>
                  <div className="flex gap-2">
                    {profile.assignedCohorts.map((cohort) => (
                      <Badge key={cohort} className="bg-[#53b7aa]/20 text-[#53b7aa]">{cohort}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
