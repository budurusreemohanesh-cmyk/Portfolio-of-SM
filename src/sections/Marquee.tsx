export function Marquee() {
  const topRowTech = [
    { name: 'React', icon: 'code' },
    { name: 'Flutter', icon: 'smartphone' },
    { name: 'TypeScript', icon: 'terminal' },
    { name: 'Tailwind CSS', icon: 'css' },
    { name: 'Firebase', icon: 'database' },
    { name: 'Supabase', icon: 'storage' },
  ];

  const bottomRowTech = [
    { name: 'Node.js', icon: 'javascript' },
    { name: 'MongoDB', icon: 'cloud' },
    { name: 'Figma', icon: 'design_services' },
    { name: 'Framer Motion', icon: 'animation' },
    { name: 'Python', icon: 'integration_instructions' },
    { name: 'Git', icon: 'merge_type' },
  ];

  const renderTechGroup = (tech: { name: string; icon: string }[], keyPrefix: string, isFirst: boolean) => (
    <div className={`flex items-center gap-8 text-black ${!isFirst ? 'ml-4' : ''}`}>
      {tech.map((t, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="flex items-center gap-8">
          <span className="flex items-center gap-2 bg-white border-4 border-black px-4 py-2 shadow-neo-sm rotate-[-1deg]">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>{t.icon}</span>
            <span className="font-display font-black text-sm uppercase">{t.name}</span>
          </span>
          {idx < tech.length - 1 && (
            <span className="w-4 h-4 bg-neo-accent border-2 border-black rotate-45"></span>
          )}
        </span>
      ))}
      <span className="w-4 h-4 bg-neo-accent border-2 border-black rotate-45 ml-8"></span>
    </div>
  );

  return (
    <section className="w-full relative py-12 flex flex-col gap-8 bg-neo-secondary border-y-8 border-black z-20 overflow-hidden">
      
      {/* Top Row (Scrolls Left) */}
      <div className="flex overflow-hidden relative w-full">
        <div className="flex animate-scroll-left whitespace-nowrap w-max gap-8 items-center px-4 hover:[animation-play-state:paused]">
          {/* Group 1 */}
          {renderTechGroup(topRowTech, 'top-g1', true)}
          {renderTechGroup(topRowTech, 'top-g2', false)}
          {renderTechGroup(topRowTech, 'top-g3', false)}
          {renderTechGroup(topRowTech, 'top-g4', false)}
        </div>
      </div>

      {/* Bottom Row (Scrolls Right) */}
      <div className="flex overflow-hidden relative w-full">
        <div className="flex animate-scroll-right whitespace-nowrap w-max gap-8 items-center px-4 hover:[animation-play-state:paused]">
          {/* Group 2 */}
          {renderTechGroup(bottomRowTech, 'bottom-g1', true)}
          {renderTechGroup(bottomRowTech, 'bottom-g2', false)}
          {renderTechGroup(bottomRowTech, 'bottom-g3', false)}
          {renderTechGroup(bottomRowTech, 'bottom-g4', false)}
        </div>
      </div>

    </section>
  );
}
