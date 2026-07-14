import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Varsha is an incredible strategist. She understood our vision perfectly and delivered a marketing plan that exceeded our expectations.",
    name: "Jessica Lee",
    title: "Founder, Avenue & Co.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "Professional, creative, and detail-oriented. The whole process was smooth from start to finish. Highly recommended.",
    name: "David Carter",
    title: "CEO, Studio Form",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
  },
  {
    quote: "Our new digital strategy not only looks amazing but also performs exceptionally well. A massive boost to our ROI.",
    name: "James Wilson",
    title: "Marketing Director, Fuel",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];

export function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" className="w-full border-b border-border bg-background">
      <div className="container mx-auto max-w-[1400px]">
        
        {/* Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-border">
          <div className="p-6 lg:p-12 border-b md:border-b-0 md:border-r border-border">
            <h2 className="font-serif text-3xl lg:text-4xl text-accent uppercase leading-tight">
              What Clients<br/>Say
            </h2>
          </div>
          <div className="p-6 lg:p-12 flex items-center border-b md:border-b-0 md:border-r border-border">
            <p className="text-sm text-primary max-w-xs">
              Honest feedback from amazing clients I've had the pleasure to work with.
            </p>
          </div>
          <div className="p-6 lg:p-12 flex items-center justify-end">
            <a href="#" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors">
              More Reviews <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Grid Row */}
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3">
          {testimonials.map((test, index) => (
            <motion.div 
              key={test.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`p-8 lg:p-12 border-b lg:border-b-0 ${index !== testimonials.length - 1 ? 'lg:border-r border-border' : ''} bg-surface/30`}
            >
              <div className="text-accent text-4xl font-serif leading-none mb-6">“</div>
              <p className="text-sm md:text-base text-primary mb-10 leading-relaxed font-medium">
                {test.quote}
              </p>
              <div className="flex items-center gap-4">
                <img src={test.image} alt={test.name} className="w-10 h-10 rounded-full object-cover grayscale" />
                <div>
                  <h4 className="text-xs font-bold text-primary">{test.name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider">{test.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
