'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  Users,
  Award,
  BookOpen,
  Edit2,
  Save,
  X,
  CheckCircle,
  Camera
} from 'lucide-react';
import { mockLearnerProfile, mockModules, mockCertificates, calculateOverallProgress } from '@/lib/learnerData';

interface ProfileData {
  fullName: string;
  email: string;
  contactNumber: string;
  institution: string;
  designation: string;
  cohort: string;
  enrollmentDate: string;
  avatarInitials: string;
  enrolledProgramme: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({
    fullName: mockLearnerProfile.fullName,
    email: mockLearnerProfile.email,
    contactNumber: '+27 82 123 4567',
    institution: mockLearnerProfile.institution,
    designation: mockLearnerProfile.designation,
    cohort: mockLearnerProfile.cohort,
    enrollmentDate: mockLearnerProfile.enrollmentDate,
    avatarInitials: mockLearnerProfile.avatarInitials,
    enrolledProgramme: mockLearnerProfile.enrolledProgramme
  });
  const [editForm, setEditForm] = useState<ProfileData>(profile);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      // Load saved profile from localStorage
      const savedProfile = localStorage.getItem('learnerProfile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        setEditForm(parsed);
      }
    } else {
      router.push('/login');
    }
  }, [router]);

  const handleEditToggle = () => {
    if (isEditing) {
      // Cancel editing - reset form to current profile
      setEditForm(profile);
    }
    setIsEditing(!isEditing);
  };

  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value,
      // Update avatar initials when name changes
      ...(field === 'fullName' ? {
        avatarInitials: value.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      } : {})
    }));
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('learnerProfile', JSON.stringify(editForm));
    setProfile(editForm);
    setIsEditing(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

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

  const overallProgress = calculateOverallProgress(mockModules);
  const completedModules = mockModules.filter(m => m.status === 'completed').length;
  const issuedCertificates = mockCertificates.filter(c => c.status === 'issued').length;

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">My Profile</h1>
              <p className="text-[#9a9da0] mt-1">Manage your account information</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Success Toast */}
          {showSaveSuccess && (
            <div className="fixed top-20 right-4 z-50 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-right">
              <CheckCircle size={20} />
              <span>Profile updated successfully!</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#a6b836] to-[#53b7aa] p-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-20 h-20 bg-white text-[#a6b836] rounded-full flex items-center justify-center text-2xl font-bold">
                        {isEditing ? editForm.avatarInitials : profile.avatarInitials}
                      </div>
                      {isEditing && (
                        <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
                          <Camera size={16} className="text-[#404541]" />
                        </button>
                      )}
                    </div>
                    <div className="text-white">
                      <h2 className="text-2xl font-bold">{isEditing ? editForm.fullName : profile.fullName}</h2>
                      <p className="text-white/80">{isEditing ? editForm.designation : profile.designation}</p>
                      <Badge className="mt-2 bg-white/20 text-white">{profile.cohort}</Badge>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-[#404541]">Personal Information</h3>
                    <div className="flex gap-2">
                      {isEditing ? (
                        <>
                          <Button
                            onClick={handleSave}
                            className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                          >
                            <Save size={16} className="mr-2" />
                            Save Changes
                          </Button>
                          <Button
                            variant="outline"
                            onClick={handleEditToggle}
                            className="border-[#e5e8e8] text-[#404541]"
                          >
                            <X size={16} className="mr-2" />
                            Cancel
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={handleEditToggle}
                          className="border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]"
                        >
                          <Edit2 size={16} className="mr-2" />
                          Edit Profile
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Full Name</label>
                      {isEditing ? (
                        <Input
                          value={editForm.fullName}
                          onChange={e => handleInputChange('fullName', e.target.value)}
                          className="border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
                        />
                      ) : (
                        <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                          <User size={18} className="text-[#9a9da0]" />
                          <span className="text-[#404541]">{profile.fullName}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Email Address</label>
                      {isEditing ? (
                        <Input
                          type="email"
                          value={editForm.email}
                          onChange={e => handleInputChange('email', e.target.value)}
                          className="border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
                        />
                      ) : (
                        <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                          <Mail size={18} className="text-[#9a9da0]" />
                          <span className="text-[#404541]">{profile.email}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Contact Number</label>
                      {isEditing ? (
                        <Input
                          type="tel"
                          value={editForm.contactNumber}
                          onChange={e => handleInputChange('contactNumber', e.target.value)}
                          className="border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
                          placeholder="+27 XX XXX XXXX"
                        />
                      ) : (
                        <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                          <Phone size={18} className="text-[#9a9da0]" />
                          <span className="text-[#404541]">{profile.contactNumber}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Designation</label>
                      {isEditing ? (
                        <Input
                          value={editForm.designation}
                          onChange={e => handleInputChange('designation', e.target.value)}
                          className="border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
                        />
                      ) : (
                        <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                          <Briefcase size={18} className="text-[#9a9da0]" />
                          <span className="text-[#404541]">{profile.designation}</span>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Institution</label>
                      {isEditing ? (
                        <Input
                          value={editForm.institution}
                          onChange={e => handleInputChange('institution', e.target.value)}
                          className="border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836]"
                        />
                      ) : (
                        <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                          <Building2 size={18} className="text-[#9a9da0]" />
                          <span className="text-[#404541]">{profile.institution}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Cohort</label>
                      <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                        <Users size={18} className="text-[#9a9da0]" />
                        <span className="text-[#404541]">{profile.cohort}</span>
                        <Badge className="bg-[#53b7aa] text-white text-xs ml-auto">Active</Badge>
                      </div>
                      {isEditing && (
                        <p className="text-xs text-[#9a9da0] mt-1">Cohort assignment cannot be changed</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#9a9da0] mb-2">Enrollment Date</label>
                      <div className="flex items-center gap-3 p-3 bg-[#f8fbfb] rounded-lg">
                        <Calendar size={18} className="text-[#9a9da0]" />
                        <span className="text-[#404541]">
                          {new Date(profile.enrollmentDate).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                      </div>
                      {isEditing && (
                        <p className="text-xs text-[#9a9da0] mt-1">Enrollment date cannot be changed</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Password Change Section */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6 mt-6">
                <h3 className="text-lg font-semibold text-[#404541] mb-4">Security</h3>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-[#f8fbfb] rounded-lg">
                  <div>
                    <p className="font-medium text-[#404541]">Password</p>
                    <p className="text-sm text-[#9a9da0]">Last changed 30 days ago</p>
                  </div>
                  <Button variant="outline" className="border-[#e5e8e8] text-[#404541] hover:bg-white">
                    Change Password
                  </Button>
                </div>
              </div>
            </div>

            {/* Stats Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                <h3 className="font-semibold text-[#404541] mb-4">Programme Progress</h3>
                <div className="text-center mb-4">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#a6b836]/10 mb-3">
                    <span className="text-3xl font-bold text-[#a6b836]">{overallProgress}%</span>
                  </div>
                  <p className="text-sm text-[#9a9da0]">Overall Completion</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-[#f8fbfb] rounded-lg">
                    <div className="flex items-center gap-2">
                      <BookOpen size={18} className="text-[#53b7aa]" />
                      <span className="text-sm text-[#404541]">Modules Completed</span>
                    </div>
                    <span className="font-semibold text-[#404541]">{completedModules}/{mockModules.length}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#f8fbfb] rounded-lg">
                    <div className="flex items-center gap-2">
                      <Award size={18} className="text-[#a6b836]" />
                      <span className="text-sm text-[#404541]">Certificates Earned</span>
                    </div>
                    <span className="font-semibold text-[#404541]">{issuedCertificates}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                <h3 className="font-semibold text-[#404541] mb-4">Enrolled Programme</h3>
                <div className="p-4 bg-[#a6b836]/10 rounded-lg">
                  <p className="font-medium text-[#404541]">{profile.enrolledProgramme}</p>
                  <Badge className="mt-2 bg-[#a6b836] text-white">{profile.cohort}</Badge>
                </div>
              </div>

              {/* Account Actions */}
              <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
                <h3 className="font-semibold text-[#404541] mb-4">Account</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]">
                    Download My Data
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]">
                    Notification Settings
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
