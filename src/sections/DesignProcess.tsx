import { useState } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import toast from 'react-hot-toast';

export function DesignProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      numeral: "01",
      icon: "visibility",
      title: "Empathize",
      description: "Deeply understanding user needs and pain points through qualitative research.",
      color: "bg-neo-purple",
      deliverables: [
        "User Persona Profiles",
        "User Journey Mapping",
        "Competitor Audits",
        "Pain Point Analysis Logs"
      ]
    },
    {
      numeral: "02",
      icon: "track_changes",
      title: "Define",
      description: "Synthesizing research data into clear, actionable project goals.",
      color: "bg-neo-blue",
      deliverables: [
        "Core Problem Statements",
        "Feature Priority Lists",
        "Information Architecture Diagram",
        "Technical Scope Document"
      ]
    },
    {
      numeral: "03",
      icon: "lightbulb",
      title: "Ideate",
      description: "Exploring a wide range of creative solutions and architectural models.",
      color: "bg-neo-yellow",
      deliverables: [
        "Low-Fi Layout Sketches",
        "Wireframe Concept Flows",
        "Visual Moodboards",
        "Interaction Design Drafts"
      ]
    },
    {
      numeral: "04",
      icon: "layers",
      title: "Prototype",
      description: "Building high-fidelity interactive models of the final product.",
      color: "bg-neo-pink",
      deliverables: [
        "High-Fidelity Figma Designs",
        "Interactive Clickable Prototype",
        "Design System Components Library",
        "Responsive Wireframes"
      ]
    },
    {
      numeral: "05",
      icon: "fact_check",
      title: "Test",
      description: "Validating design decisions through rigorous real user feedback.",
      color: "bg-neo-secondary",
      deliverables: [
        "Usability Testing Scripts",
        "A/B Test Conversion Charts",
        "Heatmap & Scrollmap Audits",
        "Feedback Revision Checklist"
      ]
    },
    {
      numeral: "06",
      icon: "rocket_launch",
      title: "Deploy",
      description: "Seamless handoff to development and launching the polished product.",
      color: "bg-neo-green",
      deliverables: [
        "Pixel-Perfect Hand-off Specs",
        "React Component Scaffolds",
        "Clean Flutter Repositories",
        "Performance Auditing Check"
      ]
    }
  ];

  // Empathize Sticky Notes State
  const [activeNote, setActiveNote] = useState<number>(0);
  const stickyNotes = [
    { text: '"The mobile checkout has too many steps and keeps failing."', author: "E-Commerce User" },
    { text: '"I want to track my chit group contributions offline securely."', author: "Finance User" },
    { text: '"It is hard to scan event tickets quickly when the internet drops."', author: "Gate Operator" }
  ];

  // Define Switch State
  const [problemIndex, setProblemIndex] = useState<number>(0);
  const [goalIndex, setGoalIndex] = useState<number>(0);
  const problems = ["Slow ticket scanning", "Manual chit book bookkeeping", "High checkout drop-off"];
  const goals = ["Instant offline verification", "Secure local sync engine", "One-click grid orders"];

  // Ideate concept randomizer
  const [ideateConcept, setIdeateConcept] = useState<string>("Click to generate a brainstorm solution");
  const concepts = [
    "Grid-based Neobrutalism layout with heavy drop shadows and high-contrast badges.",
    "Offline-first SQLite state database paired with local encrypted file storage.",
    "A clean 2-column mobile layout with animated scan feedback and audio chirps.",
    "Vibrant custom badges and card layouts highlighting peak attendance metrics."
  ];
  const randomizeConcept = () => {
    const random = concepts[Math.floor(Math.random() * concepts.length)];
    setIdeateConcept(random);
  };

  // Prototype state
  const [isHighFi, setIsHighFi] = useState<boolean>(false);

  // Test state
  const [testResult, setTestResult] = useState<{ running: boolean; winner?: string }>({ running: false });
  const runTest = () => {
    setTestResult({ running: true });
    setTimeout(() => {
      setTestResult({ 
        running: false, 
        winner: Math.random() > 0.4 ? 'Variant B (Vibrant Neobrutalist Button - 18% Higher CR)' : 'Variant A (Standard Red Button - Baseline CR)' 
      });
    }, 1500);
  };

  // Deploy state
  const mockCode = `{
  "projectName": "Lumiere",
  "theme": "Neobrutalist",
  "technologies": ["Flutter", "Riverpod", "GoRouter"],
  "designSystem": {
    "primaryColor": "#FF6B6B",
    "secondaryColor": "#FFD93D",
    "borderColor": "#000000",
    "borderWidth": "4px"
  }
}`;
  const copyCode = () => {
    navigator.clipboard.writeText(mockCode);
    toast.success("Design System specs copied to clipboard!");
  };

  return (
    <section id="services-process" className="relative z-10 py-24 md:py-32 px-6 md:px-[48px] flex flex-col justify-center border-t-8 border-black bg-neo-muted">
      <div className="max-w-[1400px] w-full mx-auto">
        {/* Header Section */}
        <div className="mb-16 max-w-4xl">
          <SectionLabel className="mb-8 rotate-[2deg] bg-white">How I Work</SectionLabel>
          <h2 className="text-section-title text-black uppercase leading-[0.9]">
            From chaos to <br/>
            <span className="bg-neo-accent text-white px-2 border-4 border-black shadow-neo-sm inline-block rotate-[-2deg] mt-4 font-black">clarity.</span>
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <button 
                key={index}
                onClick={() => setActiveStep(index)}
                className={`text-left border-4 border-black p-4 relative overflow-hidden transition-all duration-100 ${
                  isActive 
                    ? 'bg-black text-white shadow-none translate-y-1' 
                    : 'bg-white text-black shadow-neo-sm hover:bg-neo-secondary hover:-translate-y-0.5'
                }`}
              >
                <div className={`absolute top-2 right-2 text-xs font-black ${isActive ? 'text-white/30' : 'text-black/20'}`}>
                  {step.numeral}
                </div>
                <div className="flex flex-col h-full justify-between gap-4">
                  <div className={`w-10 h-10 border-2 border-black flex items-center justify-center shrink-0 ${
                    isActive ? 'bg-neo-secondary text-black' : 'bg-neo-muted text-black'
                  }`}>
                    <span className="material-symbols-outlined font-black text-lg">{step.icon}</span>
                  </div>
                  <h3 className="text-lg font-display font-black uppercase leading-tight">{step.title}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Interactive Display Container */}
        <div className="bg-white border-8 border-black p-6 md:p-10 shadow-neo-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[420px]">
          
          {/* Deliverables Checklist (Left Side) */}
          <div className="lg:col-span-5 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-black pb-8 lg:pb-0 lg:pr-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl font-display font-black text-neo-accent">{steps[activeStep].numeral}</span>
                <h3 className="text-3xl font-display font-black uppercase text-black">{steps[activeStep].title} Stage</h3>
              </div>
              <p className="font-body text-base font-bold text-black/75 mb-6 leading-relaxed">
                {steps[activeStep].description}
              </p>
              
              <label className="block text-xs font-black uppercase tracking-widest text-black/40 mb-3">Key Deliverables Checklist</label>
              <div className="space-y-2">
                {steps[activeStep].deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      id={`del-${activeStep}-${idx}`}
                      defaultChecked 
                      className="w-5 h-5 border-2 border-black rounded-none appearance-none checked:bg-neo-green checked:border-black cursor-pointer relative checked:after:content-['✓'] checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center checked:after:font-bold checked:after:text-xs" 
                    />
                    <label htmlFor={`del-${activeStep}-${idx}`} className="font-body text-[14px] font-bold text-black cursor-pointer">{item}</label>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 border-t-2 border-dashed border-black/20 pt-4 flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-wider text-black/40">Status: Active phase</span>
              <span className={`px-2 py-0.5 text-[10px] font-black uppercase border-2 border-black shadow-neo-sm ${steps[activeStep].color}`}>IN PROGRESS</span>
            </div>
          </div>

          {/* Interactive Sandbox Widget (Right Side) */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center bg-neo-muted/10 border-4 border-dashed border-black p-6 md:p-8 relative">
            <div className="absolute top-2 right-2 px-2 py-0.5 border-2 border-black bg-black text-white font-display font-black uppercase text-[10px] tracking-wider">
              Interactive Sandbox
            </div>

            {/* Widget 01: Empathize Card Reader */}
            {activeStep === 0 && (
              <div className="w-full text-center space-y-6">
                <h4 className="font-display font-black text-xl uppercase text-black">Empathy Sticky Notes</h4>
                <p className="text-xs font-black text-black/50 uppercase">Read what real users complained about during our audits:</p>
                <div className="grid grid-cols-3 gap-2">
                  {stickyNotes.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveNote(idx)}
                      className={`p-3 border-2 border-black text-[12px] font-black uppercase text-center transition-all ${
                        activeNote === idx 
                          ? 'bg-neo-secondary text-black rotate-[-2deg] shadow-neo-sm scale-[1.05]' 
                          : 'bg-white text-black rotate-[2deg] hover:bg-neo-secondary/30'
                      }`}
                    >
                      Pain Point {idx + 1}
                    </button>
                  ))}
                </div>
                <div className="bg-white border-4 border-black p-6 shadow-neo-sm rotate-[1deg]">
                  <p className="font-body font-bold text-black italic text-base">
                    {stickyNotes[activeNote].text}
                  </p>
                  <span className="block text-right text-xs font-black text-neo-accent uppercase mt-3">— {stickyNotes[activeNote].author}</span>
                </div>
              </div>
            )}

            {/* Widget 02: Define Switcher */}
            {activeStep === 1 && (
              <div className="w-full space-y-6">
                <h4 className="font-display font-black text-xl uppercase text-center text-black">Goal Formulator</h4>
                <p className="text-xs font-black text-black/50 uppercase text-center">Formulate clear design objectives by selecting a problem:</p>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-black/50 mb-1">Select User Problem</label>
                    <div className="flex gap-2">
                      {problems.map((p, i) => (
                        <button
                          key={i}
                          onClick={() => { setProblemIndex(i); setGoalIndex(i); }}
                          className={`flex-grow py-1 px-2 border-2 border-black text-[10px] font-black uppercase transition-all ${
                            problemIndex === i ? 'bg-black text-white' : 'bg-white hover:bg-neo-secondary'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white border-4 border-black p-5 shadow-neo-sm rotate-[-1deg] space-y-2">
                  <div className="text-xs font-black text-neo-accent uppercase">Problem Statement:</div>
                  <div className="font-body text-[14px] font-bold text-black">"Users struggle with <span className="underline decoration-neo-pink decoration-2">{problems[problemIndex]}</span>"</div>
                  
                  <div className="text-xs font-black text-neo-green uppercase mt-3">Actionable Design Goal:</div>
                  <div className="font-body text-[14px] font-bold text-black">"Design a system centered around <span className="underline decoration-neo-blue decoration-2">{goals[goalIndex]}</span>"</div>
                </div>
              </div>
            )}

            {/* Widget 03: Ideate Randomizer */}
            {activeStep === 2 && (
              <div className="w-full text-center space-y-6">
                <h4 className="font-display font-black text-xl uppercase text-black">Brainstorm Spinner</h4>
                <p className="text-xs font-black text-black/50 uppercase">Generate randomized creative layout & database concepts:</p>
                
                <button
                  onClick={randomizeConcept}
                  className="px-6 py-3 border-4 border-black bg-neo-yellow text-black font-display font-black uppercase tracking-wider shadow-neo-sm hover:translate-y-0.5 hover:shadow-none transition-all active:translate-y-1"
                >
                  🎰 Spin Concept
                </button>

                <div className="bg-white border-4 border-black p-6 shadow-neo-sm rotate-[2deg] min-h-[100px] flex items-center justify-center">
                  <p className="font-body font-bold text-black text-[15px]">
                    {ideateConcept}
                  </p>
                </div>
              </div>
            )}

            {/* Widget 04: Prototype Emulator */}
            {activeStep === 3 && (
              <div className="w-full flex flex-col items-center justify-center space-y-4">
                <h4 className="font-display font-black text-xl uppercase text-black text-center">Interactive App Frame</h4>
                
                {/* Emulator Container */}
                <div className="w-64 h-[240px] border-4 border-black bg-[#FFFDF5] shadow-neo-sm p-4 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex justify-between items-center border-b-2 border-black pb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider">Lumiere Scanner</span>
                    <span className="text-[10px] font-black">10:42 AM</span>
                  </div>

                  <div className="flex-grow flex flex-col items-center justify-center text-center p-3 gap-2">
                    {isHighFi ? (
                      <>
                        <div className="w-12 h-12 bg-neo-accent border-2 border-black rounded-none flex items-center justify-center shadow-neo-sm">
                          <span className="material-symbols-outlined text-white font-black text-lg">qr_code_scanner</span>
                        </div>
                        <span className="text-xs font-black uppercase tracking-wide text-black mt-2">Ready to Scan</span>
                        <div className="px-2 py-1 bg-neo-secondary border-2 border-black text-[9px] font-black uppercase shadow-neo-sm mt-1">OFFLINE ACTIVE</div>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 border-2 border-black border-dashed flex items-center justify-center">
                          <span className="text-xs font-mono">[QR]</span>
                        </div>
                        <span className="text-[10px] font-mono mt-2">Scan ID Button</span>
                        <span className="text-[9px] font-mono border border-black border-dashed px-1 mt-1">STATUS: OFFLINE</span>
                      </>
                    )}
                  </div>

                  <div className="border-t-2 border-black pt-2 flex justify-around">
                    <span className="text-[9px] font-black">HOME</span>
                    <span className="text-[9px] font-black">LOGS</span>
                  </div>
                </div>

                {/* Toggle Button */}
                <button
                  onClick={() => setIsHighFi(!isHighFi)}
                  className={`px-4 py-2 border-2 border-black font-display font-black uppercase tracking-wider text-xs shadow-neo-sm transition-all ${
                    isHighFi ? 'bg-neo-pink text-white' : 'bg-white text-black hover:bg-neo-secondary'
                  }`}
                >
                  {isHighFi ? "⬅ Switch to Wireframe" : "🎨 Apply Styled Theme"}
                </button>
              </div>
            )}

            {/* Widget 05: Test conversion simulator */}
            {activeStep === 4 && (
              <div className="w-full text-center space-y-6">
                <h4 className="font-display font-black text-xl uppercase text-black">A/B Testing Sandbox</h4>
                <p className="text-xs font-black text-black/50 uppercase">Compare checkout buttons conversions in A/B test splits:</p>
                
                <div className="flex gap-4 justify-center items-center">
                  <div className="text-center">
                    <span className="text-[9px] font-black uppercase block mb-1">Variant A</span>
                    <button className="px-3 py-1.5 border-2 border-black bg-[#FF6B6B] text-white text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000]">
                      Get Started
                    </button>
                  </div>
                  <div className="text-center">
                    <span className="text-[9px] font-black uppercase block mb-1">Variant B</span>
                    <button className="px-3 py-1.5 border-2 border-black bg-[#FFD93D] text-black text-xs font-black uppercase shadow-[2px_2px_0px_0px_#000]">
                      LET'S BUILD ➔
                    </button>
                  </div>
                </div>

                <div>
                  <button
                    onClick={runTest}
                    disabled={testResult.running}
                    className="px-6 py-2.5 border-4 border-black bg-neo-accent text-white font-display font-black uppercase tracking-wider shadow-neo-sm hover:translate-y-0.5 hover:shadow-none transition-all disabled:opacity-50"
                  >
                    {testResult.running ? "⏳ Simulating Splits..." : "📊 Run A/B Test"}
                  </button>
                </div>

                <div className="bg-white border-4 border-black p-4 shadow-neo-sm rotate-[1deg] min-h-[60px] flex items-center justify-center">
                  {testResult.running ? (
                    <div className="w-full bg-neo-muted/20 border-2 border-black h-4 overflow-hidden relative">
                      <div className="bg-neo-accent h-full animate-shimmer" style={{ width: '100%', backgroundSize: '200% 100%', backgroundImage: 'linear-gradient(90deg, #FF6B6B 25%, #FFD93D 50%, #FF6B6B 75%)' }} />
                    </div>
                  ) : testResult.winner ? (
                    <p className="font-body font-black text-black text-sm uppercase">
                      🎉 Winner: <span className="text-neo-accent">{testResult.winner}</span>
                    </p>
                  ) : (
                    <p className="font-body font-bold text-black/60 text-xs uppercase">
                      No test active. Click the button to simulate.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Widget 06: Deploy Spec Copy */}
            {activeStep === 5 && (
              <div className="w-full text-center space-y-6">
                <h4 className="font-display font-black text-xl uppercase text-black">Handoff Exporter</h4>
                <p className="text-xs font-black text-black/50 uppercase">Export clean neobrutalist specs directly for the engineers:</p>
                
                <div className="bg-black text-neo-green font-mono text-[11px] p-4 text-left border-4 border-black shadow-neo-sm overflow-x-auto max-h-[140px]">
                  <pre>{mockCode}</pre>
                </div>

                <button
                  onClick={copyCode}
                  className="px-6 py-3 border-4 border-black bg-neo-green text-black font-display font-black uppercase tracking-wider shadow-neo-sm hover:translate-y-0.5 hover:shadow-none transition-all active:translate-y-1"
                >
                  📋 Copy Handoff Spec
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
