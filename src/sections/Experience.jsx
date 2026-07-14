import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

const experiences = [
  {
    id: "01",
    company: "Digilantern",
    role: "Digital Marketing Specialist",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    desc: "Spearheaded SEO and content strategy for 10+ B2B clients, driving lead generation."
  },
  {
    id: "02",
    company: "CSD Group",
    role: "SEO Analyst",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    desc: "Optimized on-page and off-page SEO, increasing organic traffic by 40%."
  },
  {
    id: "03",
    company: "Oodles Technologies",
    role: "Digital Marketing Executive",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    desc: "Managed PPC campaigns and social media marketing for SaaS products."
  },
  {
    id: "04",
    company: "Fibr",
    role: "Marketing Intern",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80",
    desc: "Assisted in market research, competitor analysis, and email marketing flows."
  }
];

export function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="w-full border-b border-border">
      
      {/* Header Area */}
      <div className="container mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-border">
          
          {/* Title */}
          <div className="p-6 lg:p-12 border-b md:border-b-0 md:border-r border-border">
            <h2 className="font-serif text-3xl lg:text-5xl text-accent uppercase leading-tight">
              Selected<br/>Projects
            </h2>
          </div>

          {/* Description */}
          <div className="p-6 lg:p-12 flex items-center border-b md:border-b-0 md:border-r border-border">
            <p className="text-sm text-primary max-w-xs">
              A curated selection of recent work showcasing strategy, growth marketing, and analytical problem-solving.
            </p>
          </div>

          {/* Action */}
          <div className="p-6 lg:p-12 flex items-center justify-end">
            <a href="#full-experience" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors">
              View All Experience <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Grid Area */}
        <div 
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-6 border-b lg:border-b-0 ${index !== experiences.length - 1 ? 'border-r border-border' : ''} group`}
            >
              {/* Image Box */}
              <div className="aspect-square bg-surface mb-6 overflow-hidden relative">
                <img 
                  src={exp.image} 
                  alt={exp.company} 
                  className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text content */}
              <div className="flex gap-4 items-start">
                <span className="font-serif text-accent text-xl lg:text-2xl mt-1">
                  {exp.id}
                </span>
                <div>
                  <h3 className="font-bold text-primary text-lg">{exp.company}</h3>
                  <p className="text-sm text-gray-500 mt-1">{exp.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
}
