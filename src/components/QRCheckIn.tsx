'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { QrCode, Camera, Upload, CheckCircle } from 'lucide-react';

export function QRCheckIn() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
    }, 2000);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setScanSuccess(false);
      setIsScanning(false);
    }, 300);
  };

  return (
    <>
      {/* Banner */}
      <div className="bg-[rgba(166,184,54,0.1)] border border-[#a6b836]/20 rounded-xl p-6 mb-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <QrCode className="text-[#a6b836]" size={24} />
              <h3 className="text-lg font-semibold text-[#404541]">
                In-Person Class Check-In
              </h3>
            </div>
            <p className="text-[#5a5d5b] mb-4">
              Attending a clinical skills session? Scan the classroom QR to mark attendance.
            </p>
            <Button onClick={() => setIsOpen(true)} className="bg-[#a6b836] hover:bg-[#8fa02e] text-white">
              <QrCode size={16} className="mr-2" />
              Check in with QR
            </Button>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#404541]">QR Code Check-In</DialogTitle>
            <DialogDescription className="text-[#9a9da0]">
              {scanSuccess
                ? 'Successfully checked in!'
                : 'Position the QR code within the frame or upload an image'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {!scanSuccess ? (
              <>
                <div className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden">
                  {isScanning ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3/4 h-3/4 border-4 border-[#53b7aa] rounded-lg animate-pulse">
                        <div className="absolute inset-0 bg-[#53b7aa]/20 animate-ping" />
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-3/4 h-3/4 border-4 border-white/50 rounded-lg">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#a6b836] rounded-tl-lg" />
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#a6b836] rounded-tr-lg" />
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#a6b836] rounded-bl-lg" />
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#a6b836] rounded-br-lg" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 opacity-50" />
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleScan}
                    disabled={isScanning}
                    className="flex-1 bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                  >
                    <Camera size={16} className="mr-2" />
                    {isScanning ? 'Scanning...' : 'Scan QR Code'}
                  </Button>
                  <Button variant="outline" className="flex-1 border-[#e5e8e8] text-[#404541] hover:bg-[#f8fbfb]">
                    <Upload size={16} className="mr-2" />
                    Upload Image
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-[#404541] mb-2">
                  Checked in Successfully!
                </h3>
                <div className="bg-[#f8fbfb] rounded-lg p-4 text-left space-y-2">
                  <p className="text-sm">
                    <span className="font-medium text-[#5a5d5b]">Course:</span>{' '}
                    <span className="text-[#404541]">Medication Administration: Skills Lab 1</span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium text-[#5a5d5b]">Venue:</span>{' '}
                    <span className="text-[#404541]">Nursing Lab A</span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium text-[#5a5d5b]">Time:</span>{' '}
                    <span className="text-[#404541]">09:00</span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium text-[#5a5d5b]">Status:</span>{' '}
                    <span className="text-green-600 font-medium">Success</span>
                  </p>
                </div>
                <Button
                  onClick={handleClose}
                  className="mt-4 bg-[#a6b836] hover:bg-[#8fa02e] text-white"
                >
                  Done
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
