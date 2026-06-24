import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import Section from '../components/Section';
import { PROJECTS } from '../data';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  
  const categories = ['All', 'Full Stack', 'Frontend'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category === filter);

  return (
    <Section id="projects" title="My Projects">
      
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              filter === cat 
                ? 'bg-accent text-white shadow-[0_0_15px_rgba(14,165,233,0.5)]' 
                : 'glass text-text-muted hover:text-white hover:bg-surface'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden group"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-60"></div>
                
                {/* Fallback pattern if image fails or before loading. Using gradient for premium feel. */}
                <div className="absolute inset-0 bg-surface flex items-center justify-center">
                  <span className="text-4xl text-white/10 font-bold">{project.title.substring(0, 2).toUpperCase()}</span>
                </div>
                
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 z-0"
                />
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center gap-4">
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-surface text-white flex items-center justify-center hover:bg-accent transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <FaGithub size={20} />
                  </a>
                  {/* Assuming live demo would go here */}
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-surface text-white flex items-center justify-center hover:bg-teal transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                  >
                    <FaExternalLinkAlt size={18} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-muted text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-surface text-accent text-xs font-medium rounded-full border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default Projects;
