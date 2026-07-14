import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, TrendingUp, Search, PenTool } from 'lucide-react';

const skills = [
  { name: "SEO Optimization", level: 95 },
  { name: "Paid Advertising", level: 90 },
  { name: "Content Strategy", level: 85 },
  { name: "Analytics & Data", level: 90 },
  { name: "CRM & Email", level: 80 },
  { name: "Growth Hacking", level: 85 },
];

const features = [
  {
    icon: <Search className="w-5 h-5 text-white" />,
    title: "SEARCH ENGINE OPTIMIZATION",
    desc: "Focus on driving organic traffic and meaningful user engagement."
  },
  {
    icon: <TrendingUp className="w-5 h-5 text-white" />,
    title: "DATA-DRIVEN STRATEGY",
    desc: "High-quality, scalable, and performant marketing campaigns."
  },
  {
    icon: <Target className="w-5 h-5 text-white" />,
    title: "TARGETED ACQUISITION",
    desc: "Reaching the exact audience at the perfect time for maximum ROI."
  },
  {
    icon: <PenTool className="w-5 h-5 text-white" />,
    title: "COMPELLING CONTENT",
    desc: "Copywriting that converts and builds lasting brand loyalty."
  }
];

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="expertise" className="w-full border-b border-border bg-background">
      <div className="container mx-auto max-w-[1400px]">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3">
          
          {/* Column 1: Skills Bars */}
          <div className="p-6 lg:p-12 border-b lg:border-b-0 lg:border-r border-border">
            <h2 className="font-serif text-3xl md:text-4xl text-accent uppercase mb-10 leading-tight">
              Skills &<br/>Expertise
            </h2>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-primary mb-2">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full h-px bg-border relative">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                      className="absolute top-0 left-0 h-px bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Quote */}
          <div className="p-6 lg:p-12 border-b lg:border-b-0 lg:border-r border-border flex items-center bg-surface/50">
            <div>
              <span className="text-accent text-6xl font-serif leading-none block mb-4">“</span>
              <p className="font-serif text-2xl md:text-3xl text-primary leading-snug">
                I strategize and execute digital campaigns that are not only highly engaging but also measurable, intuitive, and deeply impactful.
              </p>
            </div>
          </div>

          {/* Column 3: Features */}
          <div className="p-6 lg:p-12 flex flex-col justify-center space-y-10">
            {features.map((feat, index) => (
              <motion.div 
                key={feat.title}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                  {feat.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                    {feat.title}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
