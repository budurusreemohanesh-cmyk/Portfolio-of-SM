import { useState } from 'react';
import { SectionLabel } from '@/components/ui/SectionLabel';
import projectImg from '../assets/images/image.png';
import asciiImg from '../assets/images/ascii.webp';
import lumiereImg from '../assets/images/lumiere.png';
import bingoImg from '../assets/images/bingo.png';
import posImg from '../assets/images/pos.png';
import techsparkImg from '../assets/images/techspark.webp';

const filters = ["All", "Frontend", "Flutter", "Full Stack"];

const projects = [
  {
    title: "Portfolio Website",
    category: "Frontend",
    tags: ["React", "TypeScript", "Framer Motion"],
    tagColor: "bg-neo-secondary", 
    meshClass: "bg-[#06B6D4]", // Fallback solid color for brutalism
    image: projectImg,
    githubLink: "#",
    liveLink: "#"
  },
  {
    title: "College Management System",
    category: "Full Stack",
    tags: ["Full Stack", "Node.js", "MongoDB"],
    tagColor: "bg-neo-accent text-white", 
    meshClass: "bg-[#7C3AED]",
    githubLink: "#",
    liveLink: "#"
  },
  {
    title: "POS System",
    category: "Frontend",
    tags: ["React", "TypeScript", "Tailwind"],
    tagColor: "bg-neo-muted", 
    meshClass: "bg-[#10B981]",
    githubLink: "https://github.com/budurusreemohanesh-cmyk/eventpos",
    liveLink: "#",
    image: posImg
  },
  {
    title: "ASCII Art Generator",
    category: "Full Stack",
    tags: ["Python", "FastAPI", "React"],
    tagColor: "bg-neo-secondary", 
    meshClass: "bg-[#F59E0B]",
    image: asciiImg,
    githubLink: "https://github.com/budurusreemohanesh-cmyk/ASCII-Art-Generator",
    liveLink: "#"
  },
  {
    title: "TechSpark 2026",
    category: "Frontend",
    tags: ["React", "FastAPI", "Firebase"],
    tagColor: "bg-neo-secondary",
    meshClass: "bg-[#FFB020]",
    image: techsparkImg,
    githubLink: "#",
    liveLink: "#"
  },
  {
    title: "Lumiere",
    category: "Flutter",
    tags: ["Flutter", "Dart", "Riverpod", "GoRouter"],
    tagColor: "bg-neo-blue text-black", 
    meshClass: "bg-[#4ECDC4]",
    githubLink: "#",
    liveLink: "#",
    image: lumiereImg
  },
  {
    title: "Multiplayer Bingo",
    category: "Frontend",
    tags: ["JavaScript", "Node.js", "Socket.IO"],
    tagColor: "bg-neo-green text-black", 
    meshClass: "bg-[#A8E6CF]",
    githubLink: "https://github.com/budurusreemohanesh-cmyk/B.I.N.G.O",
    liveLink: "https://b-i-n-g-o.onrender.com/",
    image: bingoImg
  }
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = projects.filter(project => 
    activeFilter === "All" || project.category === activeFilter
  );

  return (
    <section id="work" className="w-full relative z-10 px-6 md:px-[48px] py-24 md:py-32 flex justify-center border-t-8 border-black bg-white">
      <div className="w-full max-w-[1400px]">
        {/* Header Section */}
        <div className="mb-16">
          <SectionLabel className="mb-8 rotate-[-1deg]">Selected Work</SectionLabel>
          <h2 className="text-section-title text-black mb-8 uppercase leading-[0.9] border-l-8 border-black pl-6">
            Projects Built <br className="hidden md:block"/> with Intention
          </h2>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-8">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 border-4 border-black text-[14px] font-display font-black uppercase tracking-widest transition-all active:translate-y-1 active:shadow-none ${
                  activeFilter === filter 
                    ? 'bg-black text-white shadow-none translate-y-1' 
                    : 'bg-white text-black shadow-neo-sm hover:bg-neo-secondary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {filteredProjects.map((project, index) => (
            <div key={index} className="group bg-white border-8 border-black shadow-neo-lg overflow-hidden flex flex-col hover:shadow-none hover:translate-y-2 transition-all">
              <div className={`aspect-video overflow-hidden border-b-8 border-black relative bg-neo-muted`}>
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <>
                    {/* Simulated Image placeholder */}
                    <div className="absolute inset-0 opacity-50 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)]"></div>
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <span className="font-display font-black text-2xl md:text-4xl text-black uppercase bg-white px-4 py-2 border-4 border-black rotate-[-2deg] text-center">{project.title}</span>
                    </div>
                  </>
                )}
              </div>
              <div className="p-8 flex flex-col flex-grow bg-white">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className={`text-[12px] font-bold uppercase tracking-wider border-2 border-black px-3 py-1 ${project.tagColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-[32px] font-display font-black mb-6 text-black uppercase">{project.title}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-4 w-full">
                    {project.liveLink && project.liveLink !== "#" ? (
                      <>
                        {project.githubLink && project.githubLink !== "#" && (
                          <a 
                            className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all text-black hover:bg-neo-secondary"
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <span className="material-symbols-outlined text-xl font-black">code</span>
                          </a>
                        )}
                        <a 
                          className="flex-grow h-12 flex items-center justify-center gap-2 bg-neo-accent text-white font-display font-black uppercase tracking-wider border-4 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all text-sm"
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo 
                          <span className="material-symbols-outlined text-sm font-black">arrow_forward</span>
                        </a>
                      </>
                    ) : project.githubLink && project.githubLink !== "#" ? (
                      <a 
                        className="w-full h-12 flex items-center justify-center gap-2 bg-neo-accent text-white font-display font-black uppercase tracking-wider border-4 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-y-1 hover:shadow-none transition-all text-sm"
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project 
                        <span className="material-symbols-outlined text-sm font-black">arrow_forward</span>
                      </a>
                    ) : (
                      <>
                        <a className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center opacity-50 cursor-not-allowed pointer-events-none text-black" href="#">
                          <span className="material-symbols-outlined text-xl font-black">code</span>
                        </a>
                        <a className="flex-grow h-12 flex items-center justify-center gap-2 bg-neo-accent text-white font-display font-black uppercase tracking-wider border-4 border-black opacity-50 cursor-not-allowed pointer-events-none text-sm" href="#">
                          Live Demo 
                          <span className="material-symbols-outlined text-sm font-black">arrow_forward</span>
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
