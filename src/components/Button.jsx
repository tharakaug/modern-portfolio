import { motion } from 'framer-motion';

const Button = ({ children, onClick, href, variant = 'primary', className = '', type = 'button' }) => {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:-translate-y-1";
  
  const variants = {
    primary: "bg-accent hover:bg-white hover:text-accent text-white",
    outline: "border-2 border-teal text-teal hover:bg-teal hover:text-white glass",
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a 
        href={href} 
        className={classes}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button 
      type={type} 
      onClick={onClick} 
      className={classes}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
