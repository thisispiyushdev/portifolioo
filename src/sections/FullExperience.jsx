import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const detailedExperience = [
  {
    year: "May 2024 - Present",
    company: "Rozana Rural Commerce Pvt. Ltd.",
    role: "Marketing Specialist",
    details: [
      "Performance Analysis of Ads (Meta Ads, Google Ads, Youtube Ads, Marketplace Campaigns Handling)",
      "Retention Marketing - CRM (SMS, Whatsapp, RCS, Web Push Notification, App Push Notification, In-App Push, Flows Management)",
      "Tools Using in work: Moengage, Apptrove, Karix, Gupshup",
      "Handling Offline Marketing Branding",
      "Local Search Visibility (Local SEO)"
    ]
  },
  {
    year: "Feb 2024 - Apr 2025",
    company: "WTicabs",
    role: "Sr. Digital Marketing Executive",
    details: [
      "Strategy Development and Content Creation and Management",
      "Optimize Website Structure",
      "Analytics and Reporting (Analyze Website Traffic and User Behavior, Campaign Performance)",
      "Team Collaboration and Leadership & Project Leader and Management",
      "Social Media Account Analyzing and Strategy Developing",
      "Performance Analysis of Ads (Meta Ads, Google Ads)"
    ]
  },
  {
    year: "July 2022 - Jan 2024",
    company: "Coworkrz & IIDL",
    role: "Digital Marketing Trainer",
    details: [
      "Attending training sessions of students and Trained 30+ Digital Marketing Students",
      "Self-Generating Modules for Training Session",
      "Implement digital marketing campaigns across various channels, such as social media, content marketing, and paid advertising.",
      "Collaborate with the team to ensure campaigns align with overall marketing goals.",
      "Manage and monitor social media accounts, including posting content, engaging with followers, and analyzing social media performance.",
      "Implement social media advertising campaigns.",
      "Provide regular reports on campaign performance and make data-driven recommendations.",
      "Foster engagement with the target audience through social media interactions, comments, and other online forums."
    ]
  },
  {
    year: "Aug 2021 - June 2022",
    company: "Webspy Technology",
    role: "Digital Marketing Executive & Content Writer (Internship)",
    details: [
      "Develop and create engaging and relevant content for digital channels, including website, blog posts, social media, and email",
      "Optimize content for search engines (SEO) to improve visibility and reach",
      "Seek opportunities for professional development in the field of digital marketing.",
      "Monitor and analyze key performance indicators (KPIs) to assess the success of digital marketing efforts.",
      "Implement strategies to enhance customer loyalty and satisfaction"
    ]
  },
  {
    year: "Jan 2021 - July 2021",
    company: "Iweb Resource",
    role: "Digital Marketing Executive (Internship)",
    details: [
      "Optimize website content and structure for search engines to improve organic search rankings.",
      "Stay informed about industry trends and competitor activities.",
      "Conduct competitive analysis to identify strengths, weaknesses, opportunities, and threats.",
      "Utilize marketing technology tools and platforms to streamline processes and enhance campaign effectiveness.",
      "Stay updated on the latest digital marketing tools and technologies.",
      "Stay updated on industry best practices, trends, and emerging technologies."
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
