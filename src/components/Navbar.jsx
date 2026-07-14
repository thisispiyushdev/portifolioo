import { ArrowRight, Asterisk } from 'lucide-react';
import { cn } from '../utils';

export function Navbar() {
  return (
    <header className="w-full border-b border-border bg-background">
      <div className="container mx-auto px-6 max-w-[1400px]">
        <div className="flex justify-between items-center py-4 text-xs font-bold tracking-widest uppercase">
          
          <div className="flex items-center gap-2">
            <Asterisk className="w-4 h-4 text-accent" />
            <span>Digital Marketing Specialist</span>
          </div>

          <div className="hidden md:flex gap-8">
             <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
             <a href="#full-experience" className="hover:text-accent transition-colors">Experience</a>
             <a href="#expertise" className="hover:text-accent transition-colors">Expertise</a>
          </div>

          <a href="#contact" className="flex items-center gap-2 hover:text-accent transition-colors group">
            <span>Available For Freelance</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
        </div>
      </div>
    </header>
  );
}
