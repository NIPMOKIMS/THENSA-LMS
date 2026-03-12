'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HelpCircle, Eye, EyeOff, Mail, Lock, User, Phone, Building2, Briefcase, Users, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    institution: '',
    designation: '',
    intake: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [showSupport, setShowSupport] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!formData.intake) {
      setError('Please select an intake cohort');
      return;
    }

    // Get existing pending registrations
    const existingRegistrations = JSON.parse(localStorage.getItem('pendingRegistrations') || '[]');

    // Add new registration
    const newRegistration = {
      id: Date.now().toString(),
      fullName: formData.fullName,
      email: formData.email,
      contactNumber: formData.contactNumber,
      institution: formData.institution,
      designation: formData.designation,
      intake: formData.intake,
      password: formData.password,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    existingRegistrations.push(newRegistration);
    localStorage.setItem('pendingRegistrations', JSON.stringify(existingRegistrations));

    // Show pending approval message
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#f8fbfb] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100">
          <div className="bg-white p-8 text-center border-b border-gray-100">
            <div className="flex justify-center mb-6">
              <div className="flex items-center justify-center gap-4">
                <img src="https://africanscientists.africa/wp-content/uploads/2025/05/dsti-1024x382.jpg" alt="DSTI" className="h-12 w-auto" />
                <div className="w-px h-10 bg-gray-300"></div>
                <img src="/thensa-logo.png" alt="THENSA" className="h-10 w-auto" />
              </div>
            </div>
          </div>

          <div className="p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[rgba(166,184,54,0.1)] rounded-full mb-6">
              <Clock className="text-[#a6b836]" size={40} />
            </div>

            <h2 className="text-2xl font-bold text-[#404541] mb-3">Registration Submitted!</h2>
            <p className="text-[#5a5d5b] mb-6">
              Your registration is pending admin approval. You will receive an email notification once your account has been approved.
            </p>

            <div className="bg-[#f8fbfb] rounded-lg p-4 text-left mb-6 border border-[#e5e8e8]">
              <h3 className="font-semibold text-[#404541] mb-3">Registration Details:</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-[#9a9da0]">Name:</span> <span className="text-[#404541] font-medium">{formData.fullName}</span></p>
                <p><span className="text-[#9a9da0]">Email:</span> <span className="text-[#404541] font-medium">{formData.email}</span></p>
                <p><span className="text-[#9a9da0]">Institution:</span> <span className="text-[#404541] font-medium">{formData.institution}</span></p>
                <p><span className="text-[#9a9da0]">Intake:</span> <span className="text-[#404541] font-medium">{formData.intake}</span></p>
                <p><span className="text-[#9a9da0]">Status:</span> <span className="text-orange-600 font-medium">Pending Approval</span></p>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/login">
                <Button className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white">
                  Back to Login
                </Button>
              </Link>
              <Link href="/admin">
                <Button variant="outline" className="w-full border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]">
                  Go to Admin Portal (Demo)
                </Button>
              </Link>
            </div>
          </div>

          <div className="px-8 py-4 bg-[#f8fbfb] border-t border-[#e5e8e8]">
            <p className="text-xs text-center text-[#9a9da0]">© 2025 DSTI-THENSA. All rights reserved.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fbfb] flex items-center justify-center p-4">
      <button
        onClick={() => setShowSupport(!showSupport)}
        className="fixed top-6 right-6 z-50 bg-white text-[#a6b836] p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
        title="Get Help"
      >
        <HelpCircle size={24} />
      </button>

      {showSupport && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4" onClick={() => setShowSupport(false)}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-bold text-[#404541] mb-4">Need Help?</h3>
            <div className="space-y-3 text-sm text-[#404541]">
              <p><strong>Registration Support:</strong></p>
              <p>Having trouble signing up? Our support team is here to help!</p>
              <p className="pt-3"><strong>Contact Support:</strong></p>
              <p>Email: support@nipmo.org.za</p>
              <p>Phone: +27 12 844 0000</p>
              <p>WhatsApp: +27 82 123 4567</p>
            </div>
            <Button
              onClick={() => setShowSupport(false)}
              className="w-full mt-4 bg-[#a6b836] hover:bg-[#8fa02e] text-white"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100">
        <div className="bg-white p-6 text-center border-b border-gray-100">
          <div className="flex justify-center mb-4">
            <div className="flex items-center justify-center gap-3">
              <img src="https://africanscientists.africa/wp-content/uploads/2025/05/dsti-1024x382.jpg" alt="DSTI" className="h-10 w-auto" />
              <div className="w-px h-8 bg-gray-300"></div>
              <img src="/thensa-logo.png" alt="THENSA" className="h-8 w-auto" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-[#404541] mb-1">Create Account</h1>
          <p className="text-[#9a9da0] text-sm">Join the DSTI-THENSA learning platform</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="pl-10 border-[#e5e8e8]"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="pl-10 border-[#e5e8e8]"
                  required
                />
              </div>
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Contact Number *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="+27 XX XXX XXXX"
                  className="pl-10 border-[#e5e8e8]"
                  required
                />
              </div>
            </div>

            {/* Institution */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Institution *</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type="text"
                  name="institution"
                  value={formData.institution}
                  onChange={handleChange}
                  placeholder="Enter your institution/organization"
                  className="pl-10 border-[#e5e8e8]"
                  required
                />
              </div>
            </div>

            {/* Designation */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Designation *</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  placeholder="e.g., Registered Nurse, Student Nurse"
                  className="pl-10 border-[#e5e8e8]"
                  required
                />
              </div>
            </div>

            {/* Intake Selection */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Intake Selection *</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0] z-10" size={18} />
                <select
                  name="intake"
                  value={formData.intake}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-[#e5e8e8] rounded-md bg-white text-[#404541] focus:outline-none focus:ring-2 focus:ring-[#a6b836] focus:border-transparent"
                  required
                >
                  <option value="">Select your intake cohort</option>
                  <option value="Cohort 1">Cohort 1 - January 2026</option>
                  <option value="Cohort 2">Cohort 2 - July 2026</option>
                </select>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="pl-10 pr-10 border-[#e5e8e8]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9da0] hover:text-[#404541]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-xs text-[#9a9da0] mt-1">Must be at least 6 characters</p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-1.5">Confirm Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={18} />
                <Input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="pl-10 pr-10 border-[#e5e8e8]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9da0] hover:text-[#404541]"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input type="checkbox" className="mt-1 rounded border-[#e5e8e8] text-[#a6b836]" required />
              <label className="text-xs text-[#5a5d5b]">
                I agree to the <button type="button" className="text-[#a6b836] hover:underline">Terms & Conditions</button> and <button type="button" className="text-[#a6b836] hover:underline">Privacy Policy</button>
              </label>
            </div>

            <Button type="submit" className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white py-5 text-base font-semibold flex items-center justify-center gap-2">
              Submit Registration <ArrowRight size={18} />
            </Button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-sm text-[#5a5d5b]">
              Already have an account? <Link href="/login" className="text-[#a6b836] hover:underline font-semibold">Sign In</Link>
            </p>
          </div>
        </div>

        <div className="px-6 py-3 bg-[#f8fbfb] border-t border-[#e5e8e8]">
          <p className="text-xs text-center text-[#9a9da0]">© 2025 DSTI-THENSA. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
