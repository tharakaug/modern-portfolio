import { Link } from 'react-scroll';
import { FaHeart, FaLinkedin, FaGithub, FaFacebook, FaInstagram } from 'react-icons/fa';
import { NAV_LINKS, PERSONAL_INFO } from '../data';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: <FaLinkedin />, url: PERSONAL_INFO.socials.linkedin },
    { icon: <FaGithub />, url: PERSONAL_INFO.socials.github },
    { icon: <FaFacebook />, url: PERSONAL_INFO.socials.facebook },
    { icon: <FaInstagram />, url: PERSONAL_INFO.socials.instagram },
  ];

  return (
    <footer className="relative bg-surface pt-20 pb-10 border-t border-white/5 mt-20 overflow-hidden">
      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center md:text-left">
          
          {/* Brand/About */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-6 inline-block">
              {PERSONAL_INFO.name.split()[0]}
              <span className="text-white">.</span>
            </h3>
            <p className="text-text-muted leading-relaxed max-w-sm mx-auto md:mx-0">
              Creating digital experiences that blend creativity with functionality. Dedicated to building products that are as robust as they are beautiful.
            </p>
          </div>
          
          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-medium text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-accent rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    smooth={true}
                    duration={500}
                    className="text-text-muted hover:text-accent transition-colors cursor-pointer inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 overflow-hidden transition-all duration-300 group-hover:w-4 text-accent">→</span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Connect */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-medium text-lg mb-6 relative inline-block">
              Connect With Me
              <span className="absolute -bottom-2 left-0 w-1/2 h-[2px] bg-teal rounded-full"></span>
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-gradient-to-tr hover:from-accent hover:to-teal hover:border-transparent transition-all duration-300 transform hover:-translate-y-2 shadow-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
          
        </div>
        
        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="text-text-muted text-sm flex items-center gap-1">
            Built with React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
