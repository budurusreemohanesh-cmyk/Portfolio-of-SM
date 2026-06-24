import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export function ProjectCaseStudy() {
  return (
    <div className="bg-[#050816] min-h-screen text-white font-satoshi relative overflow-x-hidden selection:bg-[#7C3AED] selection:text-white">
      {/* TopAppBar Shared Component */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-32">
        <div className="absolute w-[60vw] h-[60vh] bg-[radial-gradient(circle,#7C3AED_0%,transparent_60%)] opacity-15 blur-[150px] -top-[10%] left-1/2 -translate-x-1/2 pointer-events-none z-0"></div>
        
        <div className="max-w-4xl mx-auto px-6 md:px-[64px]">
          {/* Hero Section */}
          <section className="mb-20 pt-10 text-center relative z-10 flex flex-col items-center">
            <div className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#7C3AED] mb-6 animate-pulse opacity-80 uppercase">
              SYSTEM_READY
            </div>
            <h1 className="font-mono text-[64px] leading-[64px] md:text-[120px] md:leading-[100px] tracking-[-0.05em] font-normal text-white mb-8 uppercase">
              Portfolio<br />System
            </h1>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#06B6D4] border border-[#06B6D4]/20 bg-[#06B6D4]/5 px-4 py-2 rounded-full uppercase">React</span>
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#7C3AED] border border-[#7C3AED]/20 bg-[#7C3AED]/5 px-4 py-2 rounded-full uppercase">TypeScript</span>
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#06B6D4] border border-[#06B6D4]/20 bg-[#06B6D4]/5 px-4 py-2 rounded-full uppercase">Framer Motion</span>
            </div>
          </section>

          {/* Overview Section */}
          <section className="mb-20 max-w-2xl mx-auto text-center relative z-10">
            <p className="font-satoshi text-[18px] leading-relaxed text-[#94A3B8]">
              A premium, high-performance portfolio system designed for ultimate technical expression. Engineered with precision to deliver a seamless, cinematic experience while maintaining peak accessibility and load times.
            </p>
          </section>

          {/* Problem & Solution */}
          <section className="grid md:grid-cols-2 gap-8 mb-20 relative z-10">
            <div className="glass-panel p-8 rounded-lg bg-[#111827]/60 backdrop-blur-md border border-white/5">
              <h3 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#F472B6] mb-4 uppercase">The Challenge</h3>
              <p className="font-satoshi text-[14px] leading-[20px] tracking-[0.01em] text-[#94A3B8]">
                Traditional portfolios often sacrifice performance for aesthetics, resulting in heavy, sluggish experiences. The challenge was to construct a highly visual, motion-rich interface that executes at 60fps without compromising on load speed or SEO metrics.
              </p>
            </div>
            <div className="glass-panel p-8 rounded-lg bg-[#111827]/60 backdrop-blur-md border border-white/5 border-l-2 border-l-[#7C3AED]">
              <h3 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-[#7C3AED] mb-4 uppercase">The Approach</h3>
              <p className="font-satoshi text-[14px] leading-[20px] tracking-[0.01em] text-[#94A3B8]">
                Leveraging a minimalist-glassmorphism aesthetic, we stripped away heavy DOM elements in favor of CSS-driven blurs, minimal SVG assets, and a strict fixed-grid layout. Data parsing is handled client-side with aggressive memoization.
              </p>
            </div>
          </section>

          {/* Key Features */}
          <section className="mb-20 relative z-10">
            <h2 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-white mb-6 text-center uppercase">Core Capabilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-panel p-6 rounded-lg bg-[#111827]/60 backdrop-blur-md border border-white/5 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-[#7C3AED] mb-4 text-3xl">bolt</span>
                <h4 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-white mb-2 uppercase">Hyper-Optimized</h4>
                <p className="font-satoshi text-[12px] leading-[20px] tracking-[0.01em] text-[#94A3B8]">Sub-100ms interaction latency.</p>
              </div>
              <div className="glass-panel p-6 rounded-lg bg-[#111827]/60 backdrop-blur-md border border-white/5 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-[#06B6D4] mb-4 text-3xl">accessibility_new</span>
                <h4 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-white mb-2 uppercase">A11Y First</h4>
                <p className="font-satoshi text-[12px] leading-[20px] tracking-[0.01em] text-[#94A3B8]">Fully keyboard navigable.</p>
              </div>
              <div className="glass-panel p-6 rounded-lg bg-[#111827]/60 backdrop-blur-md border border-white/5 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-[#7C3AED] mb-4 text-3xl">animation</span>
                <h4 className="font-mono text-[12px] leading-[16px] tracking-[0.2em] font-medium text-white mb-2 uppercase">Fluid Motion</h4>
                <p className="font-satoshi text-[12px] leading-[20px] tracking-[0.01em] text-[#94A3B8]">Physics-based spring animations.</p>
              </div>
            </div>
          </section>

          {/* Outcome / Stats */}
          <section className="mb-20 py-12 border-y border-white/10 relative z-10">
            <div className="flex flex-col md:flex-row justify-around items-center gap-8">
              <div className="text-center">
                <div className="font-mono text-[64px] leading-[64px] text-[#7C3AED] mb-2 tracking-[-0.05em]">99</div>
                <div className="font-mono text-[12px] leading-[16px] tracking-[0.2em] text-[#94A3B8] uppercase">Lighthouse Score</div>
              </div>
              <div className="hidden md:block w-px h-24 bg-white/20"></div>
              <div className="text-center">
                <div className="font-mono text-[64px] leading-[64px] text-[#06B6D4] mb-2 tracking-[-0.05em]">40<span className="text-[32px]">%</span></div>
                <div className="font-mono text-[12px] leading-[16px] tracking-[0.2em] text-[#94A3B8] uppercase">Faster Load</div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer Shared Component */}
      <Footer />
    </div>
  );
}
