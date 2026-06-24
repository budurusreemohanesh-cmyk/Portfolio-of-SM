import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/ui/SectionLabel';

export function Skills() {
  const [isMobile, setIsMobile] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const coreSkills = [
    { name: "React", color: "bg-neo-accent", initialPos: { x: -240, y: -80 }, rotation: -5 },
    { name: "Flutter", color: "bg-neo-secondary", initialPos: { x: -280, y: 160 }, rotation: 8 },
    { name: "Figma", color: "bg-neo-muted", initialPos: { x: 280, y: 140 }, rotation: -12 },
    { name: "TypeScript", color: "bg-neo-accent", initialPos: { x: 240, y: -100 }, rotation: 5 },
    { name: "Node.js", color: "bg-neo-secondary", initialPos: { x: 0, y: -230 }, rotation: -3 },
    { name: "UI/UX Design", color: "bg-white", initialPos: { x: 60, y: 220 }, rotation: 10 },
    { name: "HTML & CSS", color: "bg-neo-purple", initialPos: { x: -140, y: -240 }, rotation: 12 },
    { name: "AppScript", color: "bg-neo-blue", initialPos: { x: -360, y: 30 }, rotation: -8 },
    { name: "Firebase", color: "bg-neo-yellow", initialPos: { x: 160, y: -240 }, rotation: -15 },
    { name: "Supabase", color: "bg-neo-green", initialPos: { x: 360, y: -20 }, rotation: 10 },
    { name: "GitHub", color: "bg-white", initialPos: { x: -120, y: 270 }, rotation: -6 },
    { name: "Dart", color: "bg-neo-blue", initialPos: { x: -320, y: -140 }, rotation: 6 },
    { name: "Riverpod", color: "bg-neo-purple", initialPos: { x: -220, y: 230 }, rotation: -8 },
    { name: "GoRouter", color: "bg-white", initialPos: { x: -320, y: 300 }, rotation: 5 },
    { name: "MongoDB", color: "bg-neo-green", initialPos: { x: 320, y: -160 }, rotation: -4 },
    { name: "Framer Motion", color: "bg-neo-accent", initialPos: { x: 260, y: 220 }, rotation: 9 },
    { name: "Vanilla JS", color: "bg-neo-yellow", initialPos: { x: 120, y: -300 }, rotation: -10 },
  ];

  return (
    <section ref={constraintsRef} id="skills" className="w-full relative px-6 md:px-[48px] py-24 md:py-32 flex justify-center overflow-hidden min-h-0 md:min-h-[800px] flex-col items-center">
      
      {/* Header */}
      <div className="w-full max-w-[1400px] relative z-10 mb-16 md:mb-24 text-center flex flex-col items-center">
        <SectionLabel className="mb-8 rotate-1 bg-white">Expertise</SectionLabel>
        <h2 className="text-section-title text-black bg-white border-8 border-black p-4 shadow-[12px_12px_0px_0px_#000] rotate-[-2deg] uppercase select-none">My Technical Stack</h2>
      </div>

      {isMobile ? (
        <div className="flex flex-wrap justify-center gap-3 max-w-xl mx-auto px-4 z-10">
          {coreSkills.map((skill, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 px-4 py-2 border-4 border-black shadow-[4px_4px_0px_0px_#000] ${skill.color}`}
            >
              <div className="w-2.5 h-2.5 border-2 border-black bg-white" />
              <span className="text-black font-display font-black text-sm uppercase tracking-wider">{skill.name}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative w-full max-w-[1000px] h-[550px] flex items-center justify-center z-10">
          {coreSkills.map((skill, index) => (
            <motion.div
              key={index}
              className={`absolute flex items-center gap-3 px-6 py-3 border-4 border-black shadow-[8px_8px_0px_0px_#000] cursor-grab active:cursor-grabbing select-none ${skill.color}`}
              drag
              dragConstraints={constraintsRef}
              dragElastic={0.15}
              whileDrag={{ scale: 1.05, rotate: 0, zIndex: 50, boxShadow: "none" }}
              initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
              whileInView={{ 
                opacity: 1, 
                x: skill.initialPos.x, 
                y: skill.initialPos.y,
                rotate: skill.rotation
              }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.015, 
                type: "spring", 
                bounce: 0.25 
              }}
              whileHover={{ scale: 1.05, rotate: 0, x: skill.initialPos.x + 2, y: skill.initialPos.y + 2 }}
            >
              <div className={`w-3 h-3 rounded-none border-2 border-black bg-white`} />
              <span className="text-black font-display font-black text-xl uppercase tracking-wider">{skill.name}</span>
            </motion.div>
          ))}

          {/* Central Element */}
          <div className="text-center pointer-events-none z-0 select-none">
            <div className="w-[300px] h-[300px] bg-neo-muted border-8 border-black shadow-neo-lg rounded-full flex items-center justify-center animate-spin-slow">
              <h3 className="text-4xl font-display font-black text-black uppercase text-center leading-none">Core<br/>Skills</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
