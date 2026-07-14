import { ArrowRight, Asterisk } from 'lucide-react';
import { cn } from '../utils';

export function Navbar() {
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="w-full border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="flex justify-between items-center py-4 text-xs font-bold tracking-widest uppercase">
          
          <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center gap-2 hover:text-accent transition-colors">
            <Asterisk className="w-4 h-4 text-accent" />
            <span>Digital Marketing Specialist</span>
          </a>

          <div className="hidden md:flex gap-8">
             <a href="#projects" onClick={(e) => handleScroll(e, '#projects')} className="hover:text-accent transition-colors">Projects</a>
             <a href="#full-experience" onClick={(e) => handleScroll(e, '#full-experience')} className="hover:text-accent transition-colors">Experience</a>
             <a href="#expertise" onClick={(e) => handleScroll(e, '#expertise')} className="hover:text-accent transition-colors">Expertise</a>
          </div>

          <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="flex items-center gap-2 hover:text-accent transition-colors group">
            <span>Available For Freelance</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
        </div>
      </div>
    </header>
  );
}
