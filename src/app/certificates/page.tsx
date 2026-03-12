'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Award,
  Download,
  CheckCircle,
  Clock,
  Lock,
  Eye,
  X,
  Shield,
  Calendar,
  User,
  FileText,
  Loader2
} from 'lucide-react';
import { mockCertificates, mockLearnerProfile, mockModules } from '@/lib/learnerData';

export default function CertificatesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<typeof mockCertificates[0] | null>(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    } else {
      router.push('/login');
    }
  }, [router]);

  const generatePDF = async () => {
    if (!certificateRef.current || !selectedCertificate) return;

    setIsGeneratingPDF(true);

    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Certificate_${selectedCertificate.certificateNumber}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGeneratingPDF(false);
    }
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

  const issuedCertificates = mockCertificates.filter(c => c.status === 'issued');
  const pendingCertificates = mockCertificates.filter(c => c.status === 'pending');
  const notEligibleCertificates = mockCertificates.filter(c => c.status === 'not-eligible');

  const completedModulesCount = mockModules.filter(m => m.status === 'completed').length;
  const totalModulesCount = mockModules.length;

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Certificates</h1>
              <p className="text-[#9a9da0] mt-1">View and download your earned certificates</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Summary Card */}
          <div className="bg-gradient-to-r from-[#a6b836] to-[#53b7aa] rounded-xl p-6 text-white mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <Award size={32} />
                </div>
                <div>
                  <p className="text-white/80">Certificates Earned</p>
                  <p className="text-4xl font-bold">{issuedCertificates.length}</p>
                </div>
              </div>
              <div className="text-white/80 text-sm">
                <p>{completedModulesCount}/{totalModulesCount} modules completed</p>
                <p className="mt-1">Complete all modules and final assessment for programme certificate</p>
              </div>
            </div>
          </div>

          {/* Certificate Info */}
          <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8] mb-6">
            <p className="text-sm text-[#5a5d5b]">
              <strong>Automatic Certificate Generation:</strong> Certificates are issued upon successful completion of all module assessments.
              Each certificate includes learner's name, programme title, completion date, NIPMO and THENSA logos, certificate number, and digital signature.
              Certificates are downloadable and stored in the participant registry for verification.
            </p>
          </div>

          {/* Issued Certificates */}
          {issuedCertificates.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-600" size={20} />
                Issued Certificates ({issuedCertificates.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {issuedCertificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="bg-white rounded-xl border-2 border-[#a6b836] overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-[#a6b836]/10 p-4 border-b border-[#a6b836]/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Award className="text-[#a6b836]" size={24} />
                          <Badge className="bg-green-600 text-white">Issued</Badge>
                          {certificate.type === 'programme' && (
                            <Badge className="bg-purple-600 text-white">Programme</Badge>
                          )}
                        </div>
                        <p className="text-xs text-[#9a9da0] font-mono">{certificate.certificateNumber}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-[#404541] mb-3">{certificate.title}</h3>

                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex items-center gap-2 text-[#5a5d5b]">
                          <User size={14} className="text-[#9a9da0]" />
                          <span>{certificate.learnerName}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#5a5d5b]">
                          <FileText size={14} className="text-[#9a9da0]" />
                          <span>{certificate.programmeTitle}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#5a5d5b]">
                          <Calendar size={14} className="text-[#9a9da0]" />
                          <span>Completed: {certificate.completionDate && new Date(certificate.completionDate).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#5a5d5b]">
                          <Shield size={14} className="text-[#9a9da0]" />
                          <span>Verification: {certificate.verificationCode}</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={() => setSelectedCertificate(certificate)}
                          variant="outline"
                          className="flex-1 border-[#a6b836] text-[#a6b836] hover:bg-[#a6b836]/10"
                        >
                          <Eye size={16} className="mr-2" />
                          Preview
                        </Button>
                        <Button
                          onClick={() => setSelectedCertificate(certificate)}
                          className="flex-1 bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                        >
                          <Download size={16} className="mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pending Certificates */}
          {pendingCertificates.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <Clock className="text-orange-600" size={20} />
                Pending Certificates ({pendingCertificates.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {pendingCertificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="bg-white rounded-xl border border-orange-200 overflow-hidden"
                  >
                    <div className="bg-orange-50 p-4 border-b border-orange-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="text-orange-600" size={24} />
                          <Badge className="bg-orange-600 text-white">Pending</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-[#404541] mb-2">{certificate.title}</h3>
                      <p className="text-sm text-orange-600 mb-4">
                        Complete all module assessments and the final exam to receive this certificate.
                      </p>
                      <Button disabled className="w-full bg-gray-200 text-gray-500 cursor-not-allowed">
                        <Clock size={16} className="mr-2" />
                        In Progress
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Not Eligible Certificates */}
          {notEligibleCertificates.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-[#404541] mb-4 flex items-center gap-2">
                <Lock className="text-gray-400" size={20} />
                Upcoming Certificates ({notEligibleCertificates.length})
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {notEligibleCertificates.map((certificate) => (
                  <div
                    key={certificate.id}
                    className="bg-white rounded-xl border border-[#e5e8e8] overflow-hidden opacity-75"
                  >
                    <div className="bg-gray-50 p-4 border-b border-[#e5e8e8]">
                      <div className="flex items-center gap-2">
                        <Lock className="text-gray-400" size={24} />
                        <Badge className="bg-gray-400 text-white">Not Eligible</Badge>
                        {certificate.type === 'programme' && (
                          <Badge className="bg-purple-300 text-white">Programme</Badge>
                        )}
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-[#404541] mb-2">{certificate.title}</h3>
                      <p className="text-sm text-[#9a9da0] mb-4">
                        Complete the entire programme to unlock this certificate.
                      </p>
                      <Button disabled className="w-full bg-gray-200 text-gray-500 cursor-not-allowed">
                        <Lock size={16} className="mr-2" />
                        Locked
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Certificate Preview Modal */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCertificate(null)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#e5e8e8]">
              <h2 className="text-lg font-semibold text-[#404541]">Certificate Preview</h2>
              <button onClick={() => setSelectedCertificate(null)} className="p-2 hover:bg-[#f8fbfb] rounded-lg">
                <X size={20} className="text-[#404541]" />
              </button>
            </div>

            {/* Certificate Design */}
            <div className="p-6">
              <div
                ref={certificateRef}
                className="border-8 border-double border-[#a6b836] rounded-lg p-8 bg-gradient-to-br from-white to-[#f8fbfb]"
                style={{ aspectRatio: '1.414/1' }}
              >
                {/* Logos */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center">
                    <img
                      src="/nipmo-logo.png"
                      alt="NIPMO"
                      className="h-16 object-contain"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div className="flex items-center">
                    <img
                      src="/thensa-logo.png"
                      alt="THENSA"
                      className="h-14 object-contain"
                      crossOrigin="anonymous"
                    />
                  </div>
                </div>

                {/* Certificate Content */}
                <div className="text-center mb-8">
                  <p className="text-sm text-[#9a9da0] uppercase tracking-widest mb-3">Certificate of Completion</p>
                  <h1 className="text-2xl font-bold text-[#404541] mb-4">{selectedCertificate.title}</h1>
                  <div className="w-32 h-1 bg-[#a6b836] mx-auto mb-6"></div>
                  <p className="text-[#5a5d5b] mb-3">This is to certify that</p>
                  <p className="text-4xl font-bold text-[#a6b836] mb-4">{selectedCertificate.learnerName}</p>
                  <p className="text-[#5a5d5b] mb-3">has successfully completed</p>
                  <p className="text-xl font-semibold text-[#404541] mb-4">{selectedCertificate.programmeTitle}</p>
                  {selectedCertificate.completionDate && (
                    <p className="text-[#5a5d5b]">
                      on {new Date(selectedCertificate.completionDate).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  )}
                </div>

                {/* Signature */}
                <div className="flex items-end justify-between mt-10 pt-6 border-t border-[#e5e8e8]">
                  <div className="text-center">
                    <div className="w-40 border-b-2 border-[#404541] mb-2"></div>
                    <p className="text-sm font-semibold text-[#404541]">{selectedCertificate.signatoryName}</p>
                    <p className="text-xs text-[#9a9da0]">{selectedCertificate.signatoryTitle}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-[#9a9da0] mb-1">Certificate No.</p>
                    <p className="text-sm font-mono font-semibold text-[#404541]">{selectedCertificate.certificateNumber}</p>
                    <p className="text-xs text-[#9a9da0] mt-2">Verification: {selectedCertificate.verificationCode}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 border-2 border-[#a6b836] rounded-lg flex items-center justify-center bg-[#a6b836]/5">
                      <Shield className="text-[#a6b836]" size={28} />
                    </div>
                    <p className="text-[10px] text-[#9a9da0] mt-1">Digital Signature</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 p-4 border-t border-[#e5e8e8]">
              <Button variant="outline" onClick={() => setSelectedCertificate(null)} className="border-[#e5e8e8]">
                Close
              </Button>
              <Button
                onClick={generatePDF}
                disabled={isGeneratingPDF}
                className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
              >
                {isGeneratingPDF ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download size={16} className="mr-2" />
                    Download PDF
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
