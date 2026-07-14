import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const detailedExperience = [
  {
    year: "2023 - Present",
    company: "Digilantern",
    role: "Digital Marketing Specialist",
    details: [
      "Spearheaded comprehensive SEO strategies for 10+ B2B and B2C clients, significantly boosting organic traffic and keyword rankings.",
      "Developed and executed data-driven content marketing strategies that improved audience engagement by 45%.",
      "Managed high-budget PPC campaigns across Google Ads and Meta Ads, maintaining an average ROAS of 3.5x.",
      "Collaborated with cross-functional teams to align marketing initiatives with overall business objectives and product launches.",
      "Implemented advanced analytics tracking using GTM and Google Analytics 4 to map the complete user journey and optimize conversion rates."
    ]
  },
  {
    year: "2021 - 2023",
    company: "CSD Group",
    role: "SEO Analyst",
    details: [
      "Conducted in-depth website audits identifying technical SEO issues, resulting in a 40% improvement in site speed and crawlability.",
      "Executed large-scale link-building campaigns securing high-authority backlinks in niche industry publications.",
      "Optimized over 500 landing pages for specific long-tail keywords, leading to a 60% increase in targeted organic traffic.",
      "Created monthly performance reports utilizing Looker Studio to present actionable insights to stakeholders.",
      "Stayed ahead of Google algorithm updates, proactively adjusting on-page elements to prevent traffic drops."
    ]
  },
  {
    year: "2020 - 2021",
    company: "Oodles Technologies",
    role: "Digital Marketing Executive",
    details: [
      "Managed end-to-end social media marketing across LinkedIn, Twitter, and Facebook for SaaS products.",
      "Designed and launched email marketing workflows that nurtured leads and improved the sales pipeline conversion rate by 20%.",
      "Assisted in the creation of webinars and digital events, handling promotional strategies and post-event follow-ups.",
      "Monitored brand reputation and engaged with the community, maintaining a positive brand sentiment online."
    ]
  },
  {
    year: "2019 - 2020",
    company: "Fibr",
    role: "Marketing Intern",
    details: [
      "Supported the marketing team in competitor analysis, market research, and audience segmentation.",
      "Assisted in writing ad copy and social media captions that aligned with the brand voice.",
      "Managed data entry and lead categorization in the CRM system.",
      "Helped coordinate influencer outreach programs to expand brand visibility."
    ]
  }
];

export function FullExperience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="full-experience" className="w-full border-b border-border bg-background pt-12 pb-24">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        
        <div className="border-b border-border pb-8 mb-12">
          <h2 className="font-serif text-3xl lg:text-5xl text-primary uppercase leading-tight">
            Detailed<br/>Career History
          </h2>
        </div>

        <div ref={ref} className="space-y-16 lg:space-y-24">
          {detailedExperience.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12"
            >
              {/* Year */}
              <div className="md:col-span-3 lg:col-span-2">
                <span className="text-sm font-bold uppercase tracking-widest text-accent border-b border-accent pb-1">
                  {exp.year}
                </span>
              </div>

              {/* Company & Role */}
              <div className="md:col-span-9 lg:col-span-4">
                <h3 className="font-display text-3xl md:text-4xl uppercase text-primary leading-none mb-2">
                  {exp.company}
                </h3>
                <h4 className="font-serif text-lg md:text-xl text-gray-500 italic">
                  {exp.role}
                </h4>
              </div>

              {/* Details */}
              <div className="md:col-span-12 lg:col-span-6">
                <ul className="space-y-4">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-4 text-primary text-sm md:text-base leading-relaxed">
                      <span className="text-accent mt-1 opacity-50">✦</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
