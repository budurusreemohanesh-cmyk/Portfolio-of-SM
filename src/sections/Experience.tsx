import { useState } from 'react';
import gdgProfileImg from '../assets/images/gdg_profile.png';

interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  details: string[];
  type?: 'work' | 'education' | 'achievement';
}

export function Experience() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const items: ExperienceItem[] = [
    {
      period: "2024–PRESENT",
      role: "Design Lead",
      organization: "GDG On Campus SVCE",
      details: [
        "Managed design direction for campus dev community",
        "Organized technical events, workshops"
      ],
      type: 'work'
    },
    {
      period: "ACHIEVEMENT",
      role: "Hackathon Participant",
      organization: "2 events",
      details: [
        "Smart India Hackathon Participant",
        "National Level Tech Fest Hackathons"
      ],
      type: 'achievement'
    },
    {
      period: "ACHIEVEMENT",
      role: "Event Coordinator",
      organization: "Multiple college events",
      details: [
        "Connected AIM Event",
        "Farewell Events Management",
        "College Hackathons Organization",
        "GDG On Campus Events Logistics"
      ],
      type: 'achievement'
    },
    {
      period: "2023–2027",
      role: "B.Tech CSE (AI/ML)",
      organization: "SVCE Tirupati",
      details: [
        "Specialization in Artificial Intelligence & Machine Learning",
        "Maintaining strong academic standing and leadership roles"
      ],
      type: 'education'
    },
    {
      period: "2021–2023",
      role: "Intermediate Education",
      organization: "Narayana Junior College",
      details: [
        "Specialization in MPC (Mathematics, Physics, Chemistry)",
        "Completed Board of Intermediate Education with high distinction"
      ],
      type: 'education'
    },
    {
      period: "PASSED 2021",
      role: "Secondary School Certificate (SSC)",
      organization: "Sri Chaitanya School",
      details: [
        "Completed Board of Secondary Education with top marks",
        "Core foundation in science, math, and logical reasoning"
      ],
      type: 'education'
    }
  ];

  return (
    <section id="experience" className="relative z-10 py-24 md:py-32 px-6 md:px-[48px] flex flex-col justify-center border-t-8 border-black bg-white">
      <div className="max-w-4xl mx-auto w-full relative">
        <h2 className="text-section-title text-black mb-16 relative z-10 font-heading font-black uppercase">
          Experience & Education
        </h2>
        
        <div className="relative z-10">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-32 top-0 bottom-0 w-1 bg-black"></div>
          
          <div className="flex flex-col gap-8 md:gap-12">
            {items.map((item, index) => {
              const isHovered = hoveredIndex === index;
              return (
                <div 
                  key={index} 
                  className="relative flex items-start group cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Desktop Period */}
                  <div className="hidden md:block w-32 shrink-0 pt-1 pr-8 text-right">
                    <span className={`text-label-small text-black font-bold border-2 border-black px-2 py-1 rounded shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-colors ${
                      isHovered ? 'bg-neo-accent text-white' : 'bg-neo-purple'
                    }`}>
                      {item.period}
                    </span>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-32 -translate-x-1/2 mt-2">
                    <div className={`w-5 h-5 rounded-full border-4 border-black z-10 relative transition-transform duration-100 ${
                      isHovered ? 'bg-neo-accent scale-125' : 'bg-neo-yellow'
                    }`}></div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="pl-12 md:pl-16 flex-grow relative">
                    <div className={`p-6 bg-white border-4 border-black shadow-neo-md transition-all duration-200 ${
                      isHovered 
                        ? '-translate-y-1 shadow-[8px_8px_0px_rgba(0,0,0,1)] border-neo-accent' 
                        : 'hover:-translate-y-1 hover:shadow-[8px_8px_0px_rgba(0,0,0,1)]'
                    }`}>
                      {/* Mobile Period */}
                      <span className="md:hidden text-label-small text-black font-bold border-2 border-black bg-neo-purple px-2 py-1 inline-block mb-3 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        {item.period}
                      </span>
                      
                      <h3 className="text-card-title text-black mb-1 font-heading font-black">{item.role}</h3>
                      <h4 className="font-body font-bold text-neo-pink mb-3">
                        {item.organization}
                      </h4>
                      
                      {item.details.length > 0 && (
                        <ul className="text-body-text text-black font-medium space-y-2 mt-4 overflow-hidden">
                          {item.details.map((detail, detailIndex) => (
                            <li 
                              key={detailIndex} 
                              className={`flex items-start transition-all duration-300 ${
                                isHovered 
                                  ? 'translate-x-0 opacity-100 text-black' 
                                  : 'md:translate-x-3 md:opacity-40 text-black/60'
                              }`}
                              style={{ transitionDelay: isHovered ? `${detailIndex * 75}ms` : '0ms' }}
                            >
                              <span className="mr-2 text-neo-accent font-black">★</span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Interactive Hover-Reveal Profile Card for GDG SVCE Design Lead */}
                      {item.role === "Design Lead" && (
                        <div className={`absolute right-2 md:right-8 top-[-30px] w-20 sm:w-28 md:w-44 border-4 border-black bg-white shadow-neo-md rotate-[-4deg] p-1.5 transition-all duration-300 pointer-events-none z-20 ${
                          isHovered 
                            ? 'opacity-100 scale-100 translate-y-[-10px] md:translate-x-[40px]' 
                            : 'opacity-0 scale-90 translate-y-0 md:translate-x-0'
                        }`}>
                          <img 
                            src={gdgProfileImg} 
                            alt="GDG Profile Card" 
                            className="w-full h-auto border-2 border-black mb-1" 
                          />
                          <span className="block text-[9px] font-black uppercase text-center text-black">GDG Design Lead</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
