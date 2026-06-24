import { useState, useEffect } from 'react';
import { NAV_ITEMS } from '@/constants/data';
import { cn } from '@/utils/cn';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 w-full h-[64px] px-6 md:px-[48px] flex justify-between items-center z-50 transition-colors duration-300",
          isScrolled || isOpen
            ? "bg-white border-b-4 border-black" 
            : "bg-transparent border-b-4 border-transparent",
          className
        )}
      >
        {/* Logo */}
        <a 
          className="font-display text-[24px] font-black text-black hover:bg-neo-secondary px-2 transition-colors border-2 border-transparent hover:border-black" 
          href="#"
          onClick={() => setIsOpen(false)}
        >
          SM
        </a>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label}
              className="nav-link font-body text-[14px]" 
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        
        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a 
            className="px-4 py-2 bg-neo-secondary text-black font-bold border-4 border-black shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-wider" 
            href="https://github.com/budurusreemohanesh-cmyk"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a 
            className="px-4 py-2 bg-neo-accent text-white font-bold border-4 border-black shadow-neo-sm hover:translate-y-1 hover:shadow-none transition-all uppercase tracking-wider" 
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Let's Talk
          </a>
        </div>

        {/* Hamburger Menu Button (Mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden w-10 h-10 border-4 border-black flex items-center justify-center bg-neo-secondary shadow-neo-sm active:translate-y-0.5 active:shadow-none transition-all text-black"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
        </button>
      </header>

      {/* Mobile Drawer Navigation */}
      <div 
        className={cn(
          "fixed inset-0 top-[64px] bg-[#FFFDF5] border-t-4 border-black z-40 flex flex-col p-6 space-y-8 md:hidden transition-all duration-300 transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col space-y-4">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label}
              onClick={(e) => handleNavClick(e, item.href)}
              className="w-full py-3 px-4 border-4 border-black bg-white text-black font-display font-black text-xl uppercase tracking-wider shadow-neo-sm active:translate-y-0.5 active:shadow-none transition-all hover:bg-neo-secondary"
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        
        {/* Drawer CTAs */}
        <div className="flex flex-col gap-4 border-t-4 border-dashed border-black/25 pt-6">
          <a 
            onClick={() => setIsOpen(false)}
            className="w-full py-3 text-center bg-neo-secondary text-black font-display font-black border-4 border-black shadow-neo-sm active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider text-sm" 
            href="https://github.com/budurusreemohanesh-cmyk"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a 
            onClick={(e) => handleNavClick(e, '#contact')}
            className="w-full py-3 text-center bg-neo-accent text-white font-display font-black border-4 border-black shadow-neo-sm active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider text-sm" 
            href="#contact"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </>
  );
}
