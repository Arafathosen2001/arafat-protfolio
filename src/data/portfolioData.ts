export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  image: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    resume: string;
    about: string;
    highlights: string[];
  };
  skills: {
    frontend: string[];
    backend: string[];
    tools: string[];
  };
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Md. Arafat Hosen",
    title: "Full Stack Developer | MERN Stack | Next.js | TypeScript | AI Enthusiast",
    location: "Bangladesh (Open to Remote Roles 🚀)",
    email: "aarafat7864@gmail.com",
    github: "https://github.com/Arafathosen2001",
    linkedin: "https://www.linkedin.com/in/arafat404",
    resume: "https://docs.google.com/document/d/1xarkzZxc2mjKwg5CHe55o1BMxPfzYtjYZDw1iW_y71A/edit?usp=sharing",
    about: "I am a passionate Full Stack Developer with strong expertise in building scalable, modern, and high-performance web applications using the MERN stack and Next.js ecosystem. With deep hands-on experience in TypeScript, React, Express, MongoDB, and Next.js App Router, I specialize in crafting seamless frontend interfaces and robust backend APIs. I am constantly expanding my horizon into AI integration, Agentic Systems, and modern authentication workflows.",
    highlights: [
      "Specialized in Next.js, React, and TypeScript",
      "Proficient in RESTful API Architecture & MongoDB",
      "Passionate about Clean Code & UI/UX Perfection",
      "Open for Full-time Remote & Global Roles"
    ]
  },
  skills: {
    frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js (App Router)", "Tailwind CSS"],
    backend: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "Better Auth", "MySQL", "PHP"],
    tools: ["Git", "GitHub", "VS Code", "Vercel", "Postman", "npm / yarn"]
  },
  projects: [
    {
      id: 1,
      title: "Digital Life Lessons",
      subtitle: "Modern Full Stack Educational Platform",
      description: "Built a responsive and interactive web platform with dynamic content loading, structured routing, Next.js Server Components, and seamless user experiences.",
      tech: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/Arafathosen2001/digital-life-lessons-client",
      live: "https://digital-life-lessons-sigma.vercel.app",
      image: "https://i.ibb.co.com/Y4DXGF2R/Screenshot-2026-07-27-115855.png",
    },
    {
      id: 2,
      title: "Doctor Appointment System",
      subtitle: "Healthcare & Patient Scheduling Web App",
      description: "Designed complete healthcare solution enabling doctor lookup, real-time slot selection, appointment management, and patient record tracking.",
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/Arafathosen2001/doctor-appointment",
      live: "https://doctor-appointment-five-topaz.vercel.app",
      image: "https://i.ibb.co.com/twqmjtXP/Screenshot-2026-07-27-120012.png",
    },
    {
      id: 3,
      title: "Book Borrowing Management System",
      subtitle: "Library & Inventory Management Solution",
      description: "Developed robust inventory and borrowing management web application with role-based features, book availability tracking, and transaction records.",
      tech: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
      github: "https://github.com/Arafathosen2001/book-borrowing",
      live: "https://book-borrowing-eta.vercel.app",
      image: "https://i.ibb.co.com/MkH8zBsb/Screenshot-2026-07-27-115030.png",
    }
  ]
};
