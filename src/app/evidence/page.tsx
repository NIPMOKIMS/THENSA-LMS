'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/Sidebar';
import { MobileNav } from '@/components/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, CheckCircle, Clock, XCircle, AlertCircle } from 'lucide-react';
import { mockModules, mockEvidenceUploads } from '@/lib/learnerData';

export default function EvidencePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated');
    if (authStatus === 'true') {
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

  const pendingModules = mockModules.filter(m => m.evidenceRequired && !m.evidenceUploaded);

  return (
    <div className="flex min-h-screen bg-[#f8fbfb]">
      <MobileNav />
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#e5e8e8] sticky top-0 z-10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:pl-8">
            <div className="ml-14 md:ml-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#404541]">Evidence Uploads</h1>
              <p className="text-[#9a9da0] mt-1">Upload evidence of practical competency</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6">
          {/* Pending Alert */}
          {pendingModules.length > 0 && (
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex items-center gap-4">
              <AlertCircle className="text-orange-600 flex-shrink-0" size={24} />
              <div className="flex-1">
                <p className="font-medium text-[#404541]">Evidence Required</p>
                <p className="text-sm text-orange-600">
                  {pendingModules.length} module(s) require evidence uploads
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Uploads */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4">Pending Uploads</h2>
              {pendingModules.length > 0 ? (
                <div className="space-y-4">
                  {pendingModules.map((module) => (
                    <div key={module.id} className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-[#404541]">Module {module.number}</p>
                          <p className="text-sm text-[#5a5d5b]">{module.title}</p>
                        </div>
                        <Button
                          className="bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                          onClick={() => router.push(`/modules/${module.id}`)}
                        >
                          <Upload size={16} className="mr-2" />
                          Upload
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="mx-auto text-green-600 mb-4" size={48} />
                  <p className="text-[#404541] font-medium">All evidence uploaded!</p>
                  <p className="text-sm text-[#9a9da0]">You're up to date.</p>
                </div>
              )}
            </div>

            {/* Upload History */}
            <div className="bg-white rounded-xl border border-[#e5e8e8] p-6">
              <h2 className="text-lg font-semibold text-[#404541] mb-4">Upload History</h2>
              <div className="space-y-4">
                {mockEvidenceUploads.map((upload) => (
                  <div key={upload.id} className="p-4 bg-[#f8fbfb] rounded-lg">
                    <div className="flex items-start gap-3">
                      <FileText className="text-[#53b7aa] flex-shrink-0" size={24} />
                      <div className="flex-1">
                        <p className="font-medium text-[#404541]">{upload.fileName}</p>
                        <p className="text-sm text-[#9a9da0]">{upload.moduleName}</p>
                        <p className="text-xs text-[#9a9da0] mt-1">
                          Uploaded: {new Date(upload.uploadDate).toLocaleDateString('en-ZA')}
                        </p>
                        {upload.feedback && (
                          <p className="text-sm text-green-600 mt-2">"{upload.feedback}"</p>
                        )}
                      </div>
                      <Badge className={
                        upload.status === 'approved' ? 'bg-green-100 text-green-700' :
                        upload.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }>
                        {upload.status === 'approved' ? 'Approved' :
                         upload.status === 'pending' ? 'Pending' :
                         'Rejected'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
