export function Footer() {
  return (
    <footer className="py-8 bg-white relative flex flex-col justify-center border-t-4 border-black z-50 overflow-hidden">
      <div className="px-6 md:px-[48px] max-w-[1400px] w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="text-black font-black text-[24px] font-display px-2 bg-neo-secondary border-2 border-black rotate-[-2deg]">SM</span>
          <span className="text-black font-bold text-[14px] hidden md:inline font-body uppercase">Designing the future, one pixel at a time.</span>
        </div>
        
        <nav className="flex items-center gap-4 text-black text-[14px] font-bold font-body uppercase tracking-wider">
          <a className="hover:bg-neo-accent hover:text-white px-2 border-2 border-transparent hover:border-black transition-colors" href="#work">Work</a>
          <span>·</span>
          <a className="hover:bg-neo-accent hover:text-white px-2 border-2 border-transparent hover:border-black transition-colors" href="#about">About</a>
          <span>·</span>
          <a className="hover:bg-neo-accent hover:text-white px-2 border-2 border-transparent hover:border-black transition-colors" href="#skills">Skills</a>
          <span>·</span>
          <a className="hover:bg-neo-accent hover:text-white px-2 border-2 border-transparent hover:border-black transition-colors" href="#contact">Contact</a>
          <span>·</span>
          <a className="hover:bg-neo-accent hover:text-white px-2 border-2 border-transparent hover:border-black transition-colors" href="#experience">Resume</a>
        </nav>
        
        <div className="text-black text-[12px] font-bold font-body uppercase tracking-wider bg-neo-muted px-2 py-1 border-2 border-black rotate-[1deg]">
          © 2025 Buduru Sree Mohanesh.
        </div>
      </div>
    </footer>
  );
}
