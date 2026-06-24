import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Button from '../components/Button';
import { PERSONAL_INFO } from '../data';
import profileImg from '../assets/homeProfile.png';

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Typing effect
  useEffect(() => {
    const currentRole = PERSONAL_INFO.roles[roleIndex];
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));
        if (text === currentRole) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        }
      }
    }, isDeleting ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const socialLinks = [
    { icon: <FaLinkedin />, url: PERSONAL_INFO.socials.linkedin },
    { icon: <FaGithub />, url: PERSONAL_INFO.socials.github },
    { icon: <FaEnvelope />, url: `mailto:${PERSONAL_INFO.email}` },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center z-10 w-full relative">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1 text-center md:text-left"
        >
          <p className="text-teal font-medium mb-3 tracking-wider uppercase text-sm md:text-base">
            {/* Welcome to my portfolio */}
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            Hi, I'm <br />
            <span className="text-gradient">{PERSONAL_INFO.name}</span>
          </h1>
          <div className="h-[40px] md:h-[50px] mb-6">
            <h2 className="text-xl md:text-3xl text-text-muted font-medium">
              A <span className="text-white border-r-2 border-accent pr-1 animate-pulse">{text}</span>
            </h2>
          </div>
          <p className="text-text-muted text-base md:text-lg mb-8 max-w-lg mx-auto md:mx-0">
            I craft responsive, high-performance web applications with a focus on modern design and user experience. Let's build something amazing together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8">
            <Button href="#projects" variant="primary">
              View Projects
            </Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>
          
          <div className="flex gap-4 justify-center md:justify-start">
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-accent hover:bg-white/10 transition-colors"
                whileHover={{ y: -5 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Visual Element */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="order-1 md:order-2 flex justify-center relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent to-teal rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-float opacity-30 blur-2xl" />
            <div className="absolute inset-2 glass rounded-[30%_70%_70%_30%/30%_30%_70%_70%] animate-float border border-white/20 flex items-center justify-center overflow-hidden">
                <img 
                  src={profileImg} 
                  alt="Kavindu Tharaka" 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'block';
                  }}
                />
                <div className="hidden text-8xl text-white opacity-80 mix-blend-overlay font-bold">KT</div>
            </div>
            
            {/* Floating Tech Badges */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 -left-6 glass px-4 py-2 rounded-full border border-white/10 text-white font-medium text-sm shadow-xl flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400"></div> React
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 -right-8 glass px-4 py-2 rounded-full border border-white/10 text-white font-medium text-sm shadow-xl flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-green-400"></div> Node.js
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-full border border-white/10 text-white font-medium text-sm shadow-xl flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-purple-400"></div> UI/UX
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
