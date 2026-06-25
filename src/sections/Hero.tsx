import { useEffect, useState } from 'react';
import coverImg from '../assets/images/image.png';

interface Chip {
  label: string;
  bg: string;
  text: string;
  className: string;
}

interface Role {
  id: string;
  title: string;
  color: string;
  textColor: string;
  badgeColor: string;
  badgeText: string;
  description: string;
  cardTitle: string;
  cardSub: string;
  chips: Chip[];
}

const roles: Role[] = [
  {
    id: 'student',
    title: 'AI & ML Student',
    color: 'bg-neo-accent',
    textColor: 'text-white',
    badgeColor: 'bg-white',
    badgeText: 'IIT Tirupati',
    description: 'Intern & AI/ML student at Indian Institute of Technology Tirupati. Diving deep into Neural Networks and Computer Vision.',
    cardTitle: 'IIT Tirupati',
    cardSub: 'AI & ML Student',
    chips: [
      { label: 'Python', bg: 'bg-[#FFD43B]', text: 'text-black', className: 'top-[10%] left-[5%] float-animation-1 -rotate-6' },
      { label: 'PyTorch', bg: 'bg-[#EE4C2C]', text: 'text-white', className: 'bottom-[20%] right-[0%] float-animation-2 rotate-12' },
      { label: 'NumPy', bg: 'bg-[#013243]', text: 'text-white', className: 'top-[65%] left-[-10%] float-animation-3 -rotate-12' },
    ]
  },
  {
    id: 'flutter',
    title: 'Flutter Dev',
    color: 'bg-neo-secondary',
    textColor: 'text-black',
    badgeColor: 'bg-white',
    badgeText: 'Mobile SDK',
    description: 'Creating high-performance cross-platform Android & iOS applications with clean architecture and Dart.',
    cardTitle: 'Flutter Dev',
    cardSub: 'Mobile Architect',
    chips: [
      { label: 'Flutter', bg: 'bg-[#02569B]', text: 'text-white', className: 'top-[10%] left-[5%] float-animation-1 -rotate-6' },
      { label: 'Dart', bg: 'bg-[#0175C2]', text: 'text-white', className: 'bottom-[20%] right-[0%] float-animation-2 rotate-12' },
      { label: 'Firebase', bg: 'bg-[#FFCA28]', text: 'text-black', className: 'top-[65%] left-[-10%] float-animation-3 -rotate-12' },
    ]
  },
  {
    id: 'gdg',
    title: 'GDG Lead',
    color: 'bg-neo-muted',
    textColor: 'text-black',
    badgeColor: 'bg-white',
    badgeText: 'Community',
    description: 'Design Lead at Google Developer Groups Tirupati. Handling community branding, posters, UI layouts, and event designs.',
    cardTitle: 'GDG Lead',
    cardSub: 'Design Strategy',
    chips: [
      { label: 'Figma', bg: 'bg-[#F24E1E]', text: 'text-white', className: 'top-[10%] left-[5%] float-animation-1 -rotate-6' },
      { label: 'UI Design', bg: 'bg-[#FF8A00]', text: 'text-black', className: 'bottom-[20%] right-[0%] float-animation-2 rotate-12' },
      { label: 'Branding', bg: 'bg-black', text: 'text-white', className: 'top-[65%] left-[-10%] float-animation-3 -rotate-12' },
    ]
  },
  {
    id: 'freelancer',
    title: 'Freelance Dev',
    color: 'bg-[#FF6B6B]',
    textColor: 'text-white',
    badgeColor: 'bg-white',
    badgeText: 'Available',
    description: 'Building custom React websites, landing pages, and responsive business portals starting at ₹4,999.',
    cardTitle: 'Freelancer',
    cardSub: 'Web & React App',
    chips: [
      { label: 'React', bg: 'bg-[#61DAFB]', text: 'text-black', className: 'top-[10%] left-[5%] float-animation-1 -rotate-6' },
      { label: 'Tailwind', bg: 'bg-[#06B6D4]', text: 'text-white', className: 'bottom-[20%] right-[0%] float-animation-2 rotate-12' },
      { label: 'Next.js', bg: 'bg-black', text: 'text-white', className: 'top-[65%] left-[-10%] float-animation-3 -rotate-12' },
    ]
  }
];

const rolePhrases: Record<string, string[]> = {
  student: ["IIT Tirupati Student", "AI & ML Intern", "Neural Networks", "Computer Vision"],
  flutter: ["Flutter Developer", "Cross-Platform Apps", "Dart & Firebase", "Mobile Architect"],
  gdg: ["GDG Design Lead", "Community Assets", "Event Organizer", "Brand Designer"],
  freelancer: ["Freelance Web Builder", "React Developer", "Landing Pages & UI", "High Speed Portfolio"]
};

export function Hero() {
  const [activeRoleId, setActiveRoleId] = useState('student');
  const [text, setText] = useState('');
  
  const activeRole = roles.find(r => r.id === activeRoleId) || roles[0];
  const activePhrases = rolePhrases[activeRoleId] || rolePhrases['student'];
  
  useEffect(() => {
    let curPhraseIndex = 0;
    let sleepTime = 100;
    let isCancelled = false;

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const writeLoop = async () => {
      while (!isCancelled) {
        const curWord = activePhrases[curPhraseIndex];
        if (!curWord) break;
        
        for (let i = 0; i < curWord.length; i++) {
          if (isCancelled) return;
          setText(curWord.substring(0, i + 1));
          await sleep(sleepTime);
        }
        
        if (isCancelled) return;
        await sleep(1500); // pause at end of word
        
        for (let i = curWord.length; i > 0; i--) {
          if (isCancelled) return;
          setText(curWord.substring(0, i - 1));
          await sleep(50);
        }
        
        if (isCancelled) return;
        await sleep(400); // pause before next word
        
        if (curPhraseIndex === activePhrases.length - 1) {
          curPhraseIndex = 0;
        } else {
          curPhraseIndex++;
        }
      }
    };

    writeLoop();
    
    return () => {
      isCancelled = true;
    };
  }, [activeRoleId]);

  return (
    <section id="home" className="flex-grow flex items-center relative z-10 px-6 md:px-[48px] pt-32 pb-32 min-h-[90vh]">
      <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0">
        
        {/* Left Side (58%) */}
        <div className="w-full lg:w-[58%] flex flex-col items-start space-y-8 relative">
          
          {/* Status Pill */}
          <div className="px-4 py-2 border-4 border-black bg-neo-secondary rotate-[-2deg] flex items-center gap-3 shadow-neo-sm">
            <span className="w-3 h-3 bg-black rounded-full animate-pulse"></span>
            <span className="text-label-small font-black text-black">Available for Internships</span>
          </div>

          {/* Headings */}
          <div className="space-y-6 w-full">
            <h1 className="font-display text-[40px] sm:text-[56px] md:text-sz-hero text-black uppercase leading-[0.9]">
              Buduru Sree <br/>
              <span className="bg-neo-accent text-white px-2 border-4 border-black shadow-neo-sm inline-block rotate-[1deg] mt-2">Mohanesh</span>
            </h1>
            
            {/* Interactive Roles selector */}
            <div className="flex flex-col gap-3 w-full max-w-[550px]">
              <span className="text-[12px] font-black uppercase tracking-widest text-black/60">Hover or Click Focus Roles:</span>
              <div className="flex flex-wrap gap-2">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setActiveRoleId(r.id)}
                    onMouseEnter={() => setActiveRoleId(r.id)}
                    className={`px-4 py-2 border-4 border-black text-[14px] sm:text-[15px] font-black uppercase tracking-wider transition-all shadow-neo-sm ${
                      activeRoleId === r.id
                        ? `${r.color} ${r.textColor} translate-y-1 shadow-none`
                        : 'bg-white text-black hover:-translate-y-0.5 hover:shadow-neo-md'
                    }`}
                  >
                    {r.title}
                  </button>
                ))}
              </div>
              
              {/* Dynamic Description Box */}
              <div className="min-h-[70px] bg-white border-4 border-black p-4 shadow-neo-sm rotate-[0.5deg] mt-2 flex items-center">
                <p className="font-body font-bold text-black text-[14px] sm:text-[15px] leading-relaxed">
                  {activeRole.description}
                </p>
              </div>
            </div>
          </div>

          {/* Typewriter Effect */}
          <div className="h-10 flex items-center bg-neo-muted border-4 border-black px-4 py-2 shadow-neo-sm rotate-[1deg]">
            <span className="font-display font-black text-[18px] sm:text-[20px] text-black uppercase">{text}</span>
            <span className="w-[8px] h-[24px] bg-black ml-2 cursor-blink"></span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              className="btn-primary"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </button>
            <button className="btn-secondary">
              Download Resume
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-[20px] pt-4">
            <a 
              aria-label="GitHub" 
              className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all text-black hover:bg-neo-secondary" 
              href="https://github.com/budurusreemohanesh-cmyk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-[24px] h-[24px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
            </a>
            <a 
              aria-label="LinkedIn" 
              className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all text-black hover:bg-neo-accent" 
              href="https://www.linkedin.com/in/budurusreemohanesh/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-[24px] h-[24px]" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path></svg>
            </a>
            <a aria-label="Dribbble" className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all text-black hover:bg-neo-secondary" href="#">
              <svg className="w-[24px] h-[24px]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-8.32 12c.706-2.072 2.378-3.701 4.542-4.321-1.394 2.825-1.229 6.27.424 8.922-2.883-.169-5.188-2.316-4.966-4.601zm8.32 8.52c-2.074 0-3.957-.751-5.419-1.99 1.488-2.612 4.148-4.423 7.23-4.846-1.564 3.791-1.811 6.836-1.811 6.836zzm5.419-1.99c.969-1.636 1.139-4.225.263-6.425 2.502.501 4.417 2.453 4.887 4.965-1.42 1.341-3.219 2.16-5.15 2.46zm1.181-8.53c-2.909-.64-5.385-2.508-6.65-5.14 2.31-.69 4.896-.282 6.88 1.125-.138 1.442-.693 2.76-1.23 4.015z"></path></svg>
            </a>
          </div>
        </div>

        {/* Right Side (42%) - Brutalist Decor */}
        <div className="w-full lg:w-[42%] h-[400px] sm:h-[500px] relative flex items-center justify-center mt-12 lg:mt-0">
          
          {/* Abstract Brutalist Shape */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            {/* Image Frame (Back) */}
            <div className="absolute w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] bg-white border-8 border-black shadow-neo-md -rotate-6 translate-x-[15%] translate-y-[15%] sm:translate-x-[20%] sm:translate-y-[20%] z-0 overflow-hidden">
              <img src={coverImg} alt="Buduru Sree Mohanesh Profile Illustration" className="w-full h-full object-cover" />
            </div>
            
            {/* Yellow Board (Front) - Dynamic color, content, scale, rotation */}
            <div className={`w-[260px] h-[340px] sm:w-[300px] sm:h-[400px] border-8 border-black shadow-[8px_8px_0px_0px_#000] sm:shadow-[16px_16px_0px_0px_#000] rotate-3 sm:rotate-6 z-10 flex flex-col items-center justify-center p-6 relative transition-all duration-300 ${activeRole.color}`}>
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-white border-2 border-black px-2 py-1 shadow-neo-sm">
                <div className="w-3 h-3 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
                <span className="font-display font-black uppercase text-[12px] tracking-wider text-black">
                  {activeRole.badgeText}
                </span>
              </div>
              <div className="text-center mt-4">
                <span className="font-body font-bold uppercase text-[14px] text-black">Focus Role</span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl uppercase text-center leading-tight text-black mt-2">
                  {activeRole.cardTitle.split(' ').map((word, idx) => (
                    <span key={idx} className="block">
                      {word}
                    </span>
                  ))}
                </h3>
                <span className="text-[12px] sm:text-[14px] font-black text-black/60 bg-white/40 px-2 py-1 border-2 border-black inline-block mt-3 uppercase">
                  {activeRole.cardSub}
                </span>
              </div>
            </div>
          </div>

          {/* Floating Tech Chips - Dynamic */}
          <div className="absolute inset-0 z-20 pointer-events-none hidden md:block">
            {activeRole.chips.map((chip, index) => (
              <div 
                key={chip.label} 
                className={`absolute ${chip.className} ${chip.bg} px-4 py-2 border-4 border-black flex items-center gap-2 shadow-neo-sm`}
              >
                <span className={`w-4 h-4 border-2 border-black ${
                  index % 3 === 0 ? 'bg-black' : index % 3 === 1 ? 'bg-white' : 'rounded-full bg-white'
                }`}></span>
                <span className={`font-display font-black text-[14px] ${chip.text} uppercase tracking-wider`}>
                  {chip.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
