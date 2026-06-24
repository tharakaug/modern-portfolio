export const NAV_LINKS = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Experience", href: "experience" },
  { name: "Projects", href: "projects" },
  { name: "Contact", href: "contact" },
];

export const SKILLS = [
  {
    category: "Frontend Development",
    items: [
      { name: "React.js", level: 90, icon: "FaReact" },
      { name: "JavaScript (ES6+)", level: 85, icon: "FaJs" },
      { name: "Tailwind CSS", level: 90, icon: "SiTailwindcss" },
      { name: "HTML5/CSS3", level: 95, icon: "FaHtml5" },
    ],
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", level: 80, icon: "FaNodeJs" },
      { name: "Java (Spring Boot)", level: 75, icon: "FaJava" },
      { name: "Python", level: 70, icon: "FaPython" },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      { name: "MongoDB", level: 85, icon: "SiMongodb" },
      { name: "MySQL", level: 80, icon: "SiMysql" },
      { name: "Git & GitHub", level: 90, icon: "FaGithub" },
      { name: "Figma", level: 85, icon: "FaFigma" },
    ],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "ExploreLanka Travel",
    description: "A full-stack travel and booking platform tailored for Sri Lanka, featuring package browsing, real-time weather alerts, integrated booking, secure payment, email confirmations, and a comprehensive admin dashboard.",
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1000",
    tags: ["Spring Boot", "Node.js", "MongoDB", "React", "Tailwind CSS"],
    githubUrl: "https://github.com/tharakaug/ExploreLanka-Travel",
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Online Library System",
    description: "A full-stack web application facilitating online library operations—allowing users to search, borrow, and return books, with secure authentication, admin management, and real-time inventory control.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=1000",
    tags: ["React", "Node.js", "MongoDB", "Firebase"],
    githubUrl: "https://github.com/tharakaug/Online-library-System-frontend",
    category: "Full Stack",
  },
  {
    id: 3,
    title: "Ceylon Culinary Recipes",
    description: "A visually appealing static recipe website built showcasing traditional Ceylonese culinary delights through an elegant, responsive layout with organized recipe sections and engaging visuals.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000",
    tags: ["HTML", "CSS", "Bootstrap"],
    githubUrl: "https://github.com/tharakaug/recipe_site-with_css",
    category: "Frontend",
  },
  {
    id: 4,
    title: "Hotel Booking System",
    description: "A visually rich static hotel booking interface crafted showcasing thoughtful layout, typography, and responsive design. Ideal as a mock-up or frontend prototype for modern hospitality websites.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1000",
    tags: ["HTML", "CSS", "Responsive Design"],
    githubUrl: "https://github.com/tharakaug/Hotel_Project",
    category: "Frontend",
  },
];

export const EXPERIENCE = [
  {
    id: 1,
    role: "Software Engineer Trainee",
    company: "Ministry of Finance",
    duration: "2026 - Present",
    description: "Developed and maintained full-stack web applications using React, Node.js, and MongoDB. Collaborated with cross-functional teams to deliver scalable solutions.",
  },
  {
    id: 2,
    role: "Freelance Web Developer",
    company: "Self Employed",
    duration: "2025 - Present",
    description: "Designed and built custom websites for local businesses, focusing on responsive design, performance, and SEO best practices.",
  },
];

export const PERSONAL_INFO = {
  name: "Kavindu Tharaka",
  roles: ["Full Stack Developer", "Software Engineer", "UI/UX Designer","Web Designer"],
  email: "kavindutharaka206@gmail.com",
  phone: "+94 760676802",
  location: "Matara, Sri Lanka",
  socials: {
    linkedin: "https://www.linkedin.com/in/kavindu-tharaka-b45556319/",
    github: "https://github.com/tharakaug",
    facebook: "https://www.facebook.com/kavindu.tharaka.96155",
    instagram: "https://www.instagram.com/_kavindu_tharaka",
  }
};
