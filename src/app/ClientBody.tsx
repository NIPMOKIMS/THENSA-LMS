"use client";

import { useEffect, useState } from "react";
import { DisclaimerModal } from "@/components/DisclaimerModal";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const [disclaimerAccepted, setDisclaimerAccepted] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check localStorage for disclaimer acceptance on mount
  useEffect(() => {
    // This runs only on the client after hydration
    document.body.className = "antialiased";

    // Check if disclaimer has been accepted
    const accepted = localStorage.getItem('seabDisclaimerAccepted');
    setDisclaimerAccepted(accepted === 'true');
    setIsLoading(false);
  }, []);

  const handleAcceptDisclaimer = () => {
    localStorage.setItem('seabDisclaimerAccepted', 'true');
    setDisclaimerAccepted(true);
  };

  // Show loading state while checking localStorage
  if (isLoading) {
    return (
      <div className="antialiased min-h-screen bg-[#f8fbfb] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#a6b836] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#9a9da0]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="antialiased">
      {/* Show disclaimer modal if not accepted */}
      {!disclaimerAccepted && (
        <DisclaimerModal onAccept={handleAcceptDisclaimer} />
      )}

      {/* Content is visible but disclaimer modal overlays everything */}
      {children}
    </div>
  );
}
