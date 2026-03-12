export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#e5e8e8] py-6 mt-12">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-[#9a9da0]">
          <span>© {currentYear} DSTI-THENSA</span>
          <span className="hidden sm:inline">•</span>
          <button className="hover:text-[#a6b836] transition-colors">Support</button>
          <span className="hidden sm:inline">•</span>
          <button className="hover:text-[#a6b836] transition-colors">Privacy</button>
          <span className="hidden sm:inline">•</span>
          <button className="hover:text-[#a6b836] transition-colors">Terms</button>
        </div>
      </div>
    </footer>
  );
}
