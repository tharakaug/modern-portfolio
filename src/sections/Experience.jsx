import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import Section from '../components/Section';
import { EXPERIENCE } from '../data';

const Experience = () => {
  return (
    <Section id="experience" title="Experience & Education">
      <div className="relative max-w-4xl mx-auto">
        {/* Center glowing line for desktop */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-surface transform -translate-x-1/2 rounded-full">
          <div className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-accent to-teal opacity-50 blur-[2px]"></div>
        </div>

        {/* Left line for mobile */}
        <div className="md:hidden absolute left-8 top-0 bottom-0 w-1 bg-surface rounded-full">
          <div className="absolute top-0 bottom-0 w-full bg-gradient-to-b from-accent to-teal opacity-50 blur-[2px]"></div>
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((exp, index) => {
            const isLeft = index % 2 === 0;
            
            return (
              <div key={exp.id} className="relative flex flex-col md:flex-row items-center md:justify-between">
                
                {/* Mobile Icon */}
                <div className="md:hidden absolute left-8 w-10 h-10 rounded-full bg-surface border-2 border-accent transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_15px_rgba(14,165,233,0.5)]">
                  <FaBriefcase className="text-accent text-sm" />
                </div>

                {/* Left Side (Empty on mobile or Desktop alternate) */}
                <div className={`hidden md:block w-[45%] ${!isLeft ? 'md:order-1' : ''}`}>
                  {isLeft && (
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                      className="glass-card p-6 rounded-2xl text-right hover:-translate-y-2 transition-transform duration-300"
                    >
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <h4 className="text-accent font-medium mb-2">{exp.company}</h4>
                      <span className="inline-block px-3 py-1 bg-surface rounded-full text-text-muted text-sm mb-4">
                        {exp.duration}
                      </span>
                      <p className="text-text-muted text-sm">{exp.description}</p>
                    </motion.div>
                  )}
                </div>

                {/* Center Icon (Desktop) */}
                <div className="hidden md:flex absolute left-1/2 w-12 h-12 rounded-full bg-surface border-4 border-background transform -translate-x-1/2 items-center justify-center z-10 shadow-[0_0_20px_rgba(14,165,233,0.4)]">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-accent to-teal flex items-center justify-center">
                    <FaBriefcase className="text-white text-sm" />
                  </div>
                </div>

                {/* Right Side (Content for mobile, Alternate for desktop) */}
                <div className={`w-full pl-20 md:pl-0 md:w-[45%] ${!isLeft ? 'md:order-2' : ''}`}>
                  <div className={!isLeft ? 'block' : 'block md:hidden'}>
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5 }}
                      className="glass-card p-6 rounded-2xl md:text-left hover:-translate-y-2 transition-transform duration-300"
                    >
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <h4 className="text-accent font-medium mb-2">{exp.company}</h4>
                      <span className="inline-block px-3 py-1 bg-surface rounded-full text-text-muted text-sm mb-4">
                        {exp.duration}
                      </span>
                      <p className="text-text-muted text-sm">{exp.description}</p>
                    </motion.div>
                  </div>
                </div>
                
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
