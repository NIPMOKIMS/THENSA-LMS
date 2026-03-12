'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface DisclaimerModalProps {
  onAccept: () => void;
}

export function DisclaimerModal({ onAccept }: DisclaimerModalProps) {
  const [isScrolledToBottom, setIsScrolledToBottom] = useState(false);
  const [hasRead, setHasRead] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.target as HTMLDivElement;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 50;
    if (isAtBottom) {
      setIsScrolledToBottom(true);
      setHasRead(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#404541] to-[#2a2d2b] px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="text-[#a6b836]" size={28} />
            </div>
            <div>
              <h1 className="text-xl font-bold">Confidential Material</h1>
              <p className="text-white/70 text-sm">Intellectual Property Notice</p>
            </div>
          </div>
        </div>

        {/* Warning Banner */}
        <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center gap-3">
          <AlertTriangle className="text-amber-600 flex-shrink-0" size={20} />
          <p className="text-sm text-amber-800">
            <strong>Important:</strong> Please read this notice carefully before proceeding. You must accept the terms to access this demo.
          </p>
        </div>

        {/* Scrollable Content */}
        <div
          className="flex-1 overflow-y-auto px-6 py-5 text-[#404541]"
          onScroll={handleScroll}
        >
          <div className="prose prose-sm max-w-none">
            <p className="text-base leading-relaxed mb-4">
              The functional demonstration accompanying this proposal is the exclusive intellectual property of <strong>SEA-B Group (Pty) Ltd</strong>. This demo has been developed solely for the purpose of demonstrating our understanding of the project scope and technical approach in response to the THENSA LMS proposal.
            </p>

            <p className="text-base leading-relaxed mb-4">
              By accessing, viewing, or interacting with this demo, the recipient acknowledges and agrees to the following terms:
            </p>

            <div className="space-y-4">
              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8]">
                <h3 className="font-bold text-[#404541] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#a6b836] text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                  Ownership
                </h3>
                <p className="text-sm text-[#5a5d5b]">
                  The demo, including all source code, design elements, user interface components, architecture, and associated documentation, remains the sole and exclusive property of SEA-B Group.
                </p>
              </div>

              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8]">
                <h3 className="font-bold text-[#404541] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#a6b836] text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                  Confidentiality
                </h3>
                <p className="text-sm text-[#5a5d5b]">
                  This demo constitutes confidential and proprietary information. Recipients must maintain strict confidentiality and limit access to authorised evaluation personnel only.
                </p>
              </div>

              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8]">
                <h3 className="font-bold text-[#404541] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#a6b836] text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                  Prohibited Actions
                </h3>
                <p className="text-sm text-[#5a5d5b] mb-2">
                  The following actions are strictly prohibited without prior written consent from SEA-B Group:
                </p>
                <ul className="text-sm text-[#5a5d5b] space-y-1 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    Copying, reproducing, or duplicating any part of the demo
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    Sharing, distributing, or forwarding to unauthorised parties
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    Reverse engineering, decompiling, or attempting to extract source code
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    Replicating, recreating, or developing derivative works based on the demo
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 mt-0.5">•</span>
                    Using the demo or any of its components for any purpose other than proposal evaluation
                  </li>
                </ul>
              </div>

              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8]">
                <h3 className="font-bold text-[#404541] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#a6b836] text-white rounded-full flex items-center justify-center text-xs font-bold">4</span>
                  No License Granted
                </h3>
                <p className="text-sm text-[#5a5d5b]">
                  Access to this demo does not grant any license, right, or interest in the intellectual property contained therein. No transfer of ownership or usage rights is implied or granted by this demonstration.
                </p>
              </div>

              <div className="bg-[#f8fbfb] rounded-lg p-4 border border-[#e5e8e8]">
                <h3 className="font-bold text-[#404541] mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#a6b836] text-white rounded-full flex items-center justify-center text-xs font-bold">5</span>
                  Return or Destruction
                </h3>
                <p className="text-sm text-[#5a5d5b]">
                  Upon request by SEA-B Group, or upon conclusion of the proposal evaluation process (whichever occurs first), the recipient agrees to return or securely destroy all copies of the demo and any related materials.
                </p>
              </div>

            </div>

            {/* Copyright Footer */}
            <div className="mt-6 pt-4 border-t border-[#e5e8e8] text-center">
              <p className="text-sm font-semibold text-[#404541]">
                © 2026 SEA-B Group (Pty) Ltd. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Footer with Accept Button */}
        <div className="border-t border-[#e5e8e8] bg-[#f8fbfb] px-6 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-[#5a5d5b]">
              {hasRead ? (
                <>
                  <CheckCircle2 className="text-green-600" size={18} />
                  <span className="text-green-700">You have read the disclaimer</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="text-amber-600" size={18} />
                  <span>Scroll down to read the full disclaimer</span>
                </>
              )}
            </div>
            <Button
              onClick={onAccept}
              disabled={!hasRead}
              className={`px-8 py-2.5 font-semibold transition-all ${
                hasRead
                  ? 'bg-[#a6b836] hover:bg-[#8fa02e] text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              I Accept and Agree to the Terms
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
