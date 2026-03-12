'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HelpCircle, Eye, EyeOff, Mail, Lock, ArrowRight, Lightbulb, Building2, Award, FlaskConical, Shield, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showSupport, setShowSupport] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);

  useEffect(() => {
    // Check if disclaimer has been accepted
    const accepted = localStorage.getItem('disclaimerAccepted');
    if (accepted === 'true') {
      setDisclaimerAccepted(true);
    } else {
      setShowDisclaimer(true);
    }
  }, []);

  const handleAcceptDisclaimer = () => {
    localStorage.setItem('disclaimerAccepted', 'true');
    setDisclaimerAccepted(true);
    setShowDisclaimer(false);
  };

  // Demo credentials
  const demoCredentials = {
    email: 'demo@nipmo.org.za',
    password: 'demo123'
  };

  // Tutor credentials
  const tutorCredentials = {
    email: 'phumuza@nipmo.org.za',
    password: 'tutor123'
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check tutor credentials first
    if (email === tutorCredentials.email && password === tutorCredentials.password) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', 'tutor');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', 'Phumuza Langa');
      router.push('/tutor/dashboard');
      return;
    }

    // Check demo credentials
    if (email === demoCredentials.email && password === demoCredentials.password) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', 'student');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', 'Demo User');
      router.push('/dashboard');
      return;
    }

    // Check approved users
    const approvedUsers = JSON.parse(localStorage.getItem('approvedUsers') || '[]');
    const user = approvedUsers.find((u: { email: string; password: string }) =>
      u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', 'student');
      localStorage.setItem('userEmail', user.email);
      localStorage.setItem('userName', user.fullName);
      router.push('/dashboard');
      return;
    }

    // Check if user is pending approval
    const pendingRegistrations = JSON.parse(localStorage.getItem('pendingRegistrations') || '[]');
    const pendingUser = pendingRegistrations.find((r: { email: string; status: string }) =>
      r.email === email
    );

    if (pendingUser) {
      if (pendingUser.status === 'pending') {
        setError('Your registration is pending admin approval. Please wait for approval.');
      } else if (pendingUser.status === 'rejected') {
        setError('Your registration was not approved. Please contact support.');
      } else {
        setError('Invalid password. Please try again.');
      }
      return;
    }

    setError('Invalid email or password. Please register or contact support for demo credentials.');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#404541] to-[#2a2d2b]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1532094349884-543bc11b234d?fm=jpg&q=80&w=2000')`,
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#404541]/85 via-[#404541]/75 to-[#a6b836]/50" />
        </div>

        {/* Content on Image */}
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          {/* Spacer for top */}
          <div></div>

          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl font-bold leading-tight mb-4">
                Technology Transfer
                <br />
                <span className="text-[#a6b836]">Capacity Development</span>
              </h1>
              <p className="text-base text-white/80 max-w-md leading-relaxed">
                At Public Universities and Science Councils in South Africa
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Building2 className="text-[#a6b836]" size={22} />
                </div>
                <p className="text-xl font-bold">32</p>
                <p className="text-xs text-white/60">Universities</p>
              </div>
              <div className="text-center">
                <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <FlaskConical className="text-[#a6b836]" size={22} />
                </div>
                <p className="text-xl font-bold">8</p>
                <p className="text-xs text-white/60">Science Councils</p>
              </div>
              <div className="text-center">
                <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Lightbulb className="text-[#a6b836]" size={22} />
                </div>
                <p className="text-xl font-bold">7+</p>
                <p className="text-xs text-white/60">Modules</p>
              </div>
              <div className="text-center">
                <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                  <Award className="text-[#a6b836]" size={22} />
                </div>
                <p className="text-xl font-bold">95%</p>
                <p className="text-xs text-white/60">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-sm text-white/50">
            <p>A DSTI & THENSA Initiative</p>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-white p-4 lg:p-8">
        {/* Support Button */}
        <button
          onClick={() => setShowSupport(!showSupport)}
          className="fixed top-6 right-6 z-50 bg-[#f8fbfb] text-[#a6b836] p-3 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 border border-gray-200"
          title="Get Help"
        >
          <HelpCircle size={24} />
        </button>

        {/* Support Modal */}
        {showSupport && (
          <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4" onClick={() => setShowSupport(false)}>
            <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl font-bold text-[#404541] mb-4">Need Help?</h3>
              <div className="space-y-3 text-sm text-[#404541]">
                <p><strong>Student Demo Login:</strong></p>
                <div className="bg-[#f8fbfb] p-3 rounded border border-gray-200">
                  <p>Email: <strong>demo@nipmo.org.za</strong></p>
                  <p>Password: <strong>demo123</strong></p>
                </div>
                <p><strong>Tutor Login:</strong></p>
                <div className="bg-[#53b7aa]/10 p-3 rounded border border-[#53b7aa]/30">
                  <p>Email: <strong>phumuza@nipmo.org.za</strong></p>
                  <p>Password: <strong>tutor123</strong></p>
                </div>
                <p className="pt-3"><strong>Contact Support:</strong></p>
                <p>Email: support@nipmo.org.za</p>
                <p>Phone: +27 12 844 0000</p>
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

        <div className="w-full max-w-md">
          {/* Logos */}
          <div className="flex justify-center items-center gap-4 mb-8">
            <img
              src="/nipmo-logo.png"
              alt="NIPMO"
              className="h-12 w-auto"
            />
            <div className="w-px h-10 bg-gray-300"></div>
            <img
              src="/thensa-logo.png"
              alt="THENSA"
              className="h-10 w-auto"
            />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#404541]">Welcome Back!</h1>
            <p className="text-[#9a9da0] mt-2">Sign in to continue your learning journey</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#404541] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-10 h-12 border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836] rounded-xl"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#404541] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9da0]" size={20} />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 h-12 border-[#e5e8e8] focus:border-[#a6b836] focus:ring-[#a6b836] rounded-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9a9da0] hover:text-[#404541]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-[#e5e8e8] text-[#a6b836] focus:ring-[#a6b836]" />
                <span className="text-[#5a5d5b]">Remember me</span>
              </label>
              <a href="#" className="text-[#53b7aa] hover:text-[#53b7aa]/80 font-medium">
                Forgot password?
              </a>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-[#a6b836] hover:bg-[#8fa02e] text-white h-12 text-lg font-semibold rounded-xl"
            >
              Sign In <ArrowRight className="ml-2" size={20} />
            </Button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center space-y-4">
            <p className="text-sm text-[#9a9da0]">
              Don't have an account?{' '}
              <Link href="/register" className="text-[#53b7aa] hover:text-[#53b7aa]/80 font-medium">
                Register here
              </Link>
            </p>
            <div className="pt-4 border-t border-gray-100">
              <Link href="/admin" className="text-xs text-[#9a9da0] hover:text-[#404541]">
                Admin Portal
              </Link>
            </div>
          </div>

          {/* Footer Branding */}
          <div className="mt-8 text-center">
            <p className="text-xs text-[#9a9da0] leading-relaxed">
              Technology Transfer Capacity Development at Public Universities
              <br />and Science Councils in South Africa
            </p>
            <p className="text-xs text-[#a6b836] font-medium mt-2">A DSTI & THENSA Initiative</p>
          </div>
        </div>
      </div>
    </div>
  );
}
