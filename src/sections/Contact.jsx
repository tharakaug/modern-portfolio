import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Section from '../components/Section';
import Button from '../components/Button';
import { PERSONAL_INFO } from '../data';

const Contact = () => {
  const contactInfo = [
    { icon: <FaPhoneAlt />, title: "Phone", value: PERSONAL_INFO.phone },
    { icon: <FaEnvelope />, title: "Email", value: PERSONAL_INFO.email },
    { icon: <FaMapMarkerAlt />, title: "Location", value: PERSONAL_INFO.location },
  ];

  return (
    <Section id="contact" title="Get In Touch">
      <div className="grid md:grid-cols-2 gap-12">
        
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Let's Talk</h3>
          <p className="text-text-muted mb-8 leading-relaxed">
            I'm currently available to take on new projects. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="space-y-6">
            {contactInfo.map((info, idx) => (
              <div key={idx} className="flex items-center gap-4 group">
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center text-accent text-xl group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">{info.title}</h4>
                  <p className="text-text-muted">{info.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="glass-card p-8 rounded-2xl flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-text-muted">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  placeholder="John Doe"
                  className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-text-muted">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="john@example.com"
                  className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm font-medium text-text-muted">Subject</label>
              <input 
                type="text" 
                id="subject" 
                placeholder="How can I help you?"
                className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-text-muted">Message</label>
              <textarea 
                id="message" 
                rows="5"
                placeholder="Write your message here..."
                className="bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors resize-none"
              ></textarea>
            </div>
            
            <Button type="submit" variant="primary" className="w-full mt-2">
              Send Message
            </Button>
          </form>
        </motion.div>
        
      </div>
    </Section>
  );
};

export default Contact;
