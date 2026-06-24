import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt, FaEnvelope, FaLanguage } from 'react-icons/fa';
import Section from '../components/Section';
import { PERSONAL_INFO } from '../data';

const About = () => {
  const infoCards = [
    { icon: <FaGraduationCap />, title: "Education", value: "BSc in Computer Science" },
    { icon: <FaMapMarkerAlt />, title: "Location", value: PERSONAL_INFO.location },
    { icon: <FaEnvelope />, title: "Email", value: PERSONAL_INFO.email },
    { icon: <FaLanguage />, title: "Languages", value: "English, Sinhala" },
  ];

  return (
    <Section id="about" title="About Me">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Info Cards */}
        <div className="grid grid-cols-2 gap-4 order-2 md:order-1">
          {infoCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="text-3xl text-teal mb-4 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-white font-medium mb-1">{card.title}</h3>
              <p className="text-text-muted text-sm">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Right: Text Content */}
        <div className="order-1 md:order-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Passionate About Code & Design
            </h3>
            <p className="text-text-muted mb-4 leading-relaxed">
              I'm a creative full-stack developer passionate about building smooth, modern, and user-friendly experiences. My focus is on blending intuitive design with robust backend architecture to create efficient and scalable applications.
            </p>
            <p className="text-text-muted leading-relaxed mb-6">
              With expertise in modern JavaScript frameworks and backend technologies, I take a comprehensive approach to product development. I thrive in dynamic environments and continuously learn new technologies to stay ahead in the ever-evolving tech landscape.
            </p>
            
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="text-4xl font-bold text-accent">1+</span>
                <span className="text-text-muted text-sm leading-tight">Years of<br/>Experience</span>
              </div>
              <div className="w-px bg-white/10 mx-4"></div>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-bold text-teal">10+</span>
                <span className="text-text-muted text-sm leading-tight">Projects<br/>Completed</span>
              </div>
            </div>
          </motion.div>
        </div>
        
      </div>
    </Section>
  );
};

export default About;
