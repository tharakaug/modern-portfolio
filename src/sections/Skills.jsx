import { motion } from 'framer-motion';
import { 
  FaReact, FaJs, FaHtml5, FaNodeJs, FaJava, FaPython, 
  FaGithub, FaFigma
} from 'react-icons/fa';
import { SiTailwindcss, SiMongodb, SiMysql } from 'react-icons/si';
import Section from '../components/Section';
import { SKILLS } from '../data';

const iconMap = {
  FaReact: <FaReact />,
  FaJs: <FaJs />,
  SiTailwindcss: <SiTailwindcss />,
  FaHtml5: <FaHtml5 />,
  FaNodeJs: <FaNodeJs />,
  FaJava: <FaJava />,
  FaPython: <FaPython />,
  SiMongodb: <SiMongodb />,
  SiMysql: <SiMysql />,
  FaGithub: <FaGithub />,
  FaFigma: <FaFigma />
};

const Skills = () => {
  return (
    <Section id="skills" title="My Skills">
      <div className="grid md:grid-cols-3 gap-8">
        {SKILLS.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="glass-card p-8 rounded-2xl"
          >
            <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">
              {category.category}
            </h3>
            
            <div className="space-y-6">
              {category.items.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl text-accent">
                        {iconMap[skill.icon]}
                      </span>
                      <span className="text-white font-medium">{skill.name}</span>
                    </div>
                    <span className="text-text-muted text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-accent to-teal rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
