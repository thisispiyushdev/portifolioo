import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const achievementsList = [
  { year: "2022 - 2024", text: "2 Certificate of Appreciation by IIDL to Manage Projects" },
  { year: "2021 - 2022", text: "Managed 40 Projects worth over $20K in WST as a Digital Marketing Executive." },
  { year: "2022", text: "Get AdSense Approval Under 1 Month" },
  { year: "Oct 2020 - Dec 2020", text: "Managed 10+ Projects During 3 months of Internship worth over $3k" },
  { year: "2015 - 2020", text: "Got 5+ Certificates During Class 8 and 12 in Debates, Writing, & Speech Competitions" },
  { year: "2013 - 2017", text: "Got 4 Medals From NGO and School For punctuality, good monitor of the class, and curriculum activity" },
  { year: "2015 - 2019", text: "Being a Monitor of the Class for 5 Years Over a period of time I have developed my leadership skills" }
];

const educationList = [
  { degree: "MBA (Marketing & Sales Management)", school: "Amity University", year: "Pursuing - 1 Year" },
  { degree: "B.Com Program", school: "Delhi University", year: "Completed in 2023" },
  { degree: "12th Pass (Commerce with Maths)", school: "G.S.K.V New-Delhi, CBSE Board", year: "Completed in 2020" },
  { degree: "10th Pass", school: "G.S.K.V New-Delhi, CBSE Board", year: "Completed in 2018" }
];

const personalDetails = [
  { label: "Father's Name", value: "Mr. Subhash Tiwari" },
  { label: "Mother's Name", value: "Mrs. Nilu Devi" },
  { label: "Marital Status", value: "Single" },
  { label: "Nationality", value: "Indian" },
  { label: "Religion", value: "Hindu" },
  { label: "Gender", value: "Female" },
  { label: "D.O.B", value: "11th August, 2002" },
  { label: "Language known", value: "English and Hindi" },
  { label: "Hobbies", value: "Book Reading, Writing Stories, Poems, & Songs" }
];

export function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="additional-details" className="w-full border-b border-border bg-surface/30 pt-12 pb-24">
      <div className="container mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="border-b border-border pb-8 mb-12">
          <h2 className="font-serif text-3xl lg:text-5xl text-primary uppercase leading-tight">
            Background &<br/>Milestones
          </h2>
        </div>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
          
          {/* Achievements */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent mb-8 border-b border-border pb-4">
              Achievements
            </h3>
            <ul className="space-y-6">
              {achievementsList.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex flex-col"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-accent mb-1">{item.year}</span>
                  <span className="text-sm md:text-base text-primary leading-relaxed">{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent mb-8 border-b border-border pb-4">
              Education Background
            </h3>
            <ul className="space-y-8">
              {educationList.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                  className="flex flex-col"
                >
                  <h4 className="text-sm md:text-base font-bold text-primary mb-1">{item.degree}</h4>
                  <span className="text-sm text-gray-500">{item.school}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-accent mt-1">{item.year}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Personal Details */}
          <div>
            <h3 className="font-display text-2xl uppercase tracking-widest text-accent mb-8 border-b border-border pb-4">
              Personal Details
            </h3>
            <ul className="space-y-4">
              {personalDetails.map((item, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
                  className="flex flex-col border-b border-border/50 pb-3 last:border-0"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">{item.label}</span>
                  <span className="text-sm md:text-base text-primary">{item.value}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
