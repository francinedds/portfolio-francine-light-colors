import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    // Projeto #1
    {
      title: "Login FullStack",
      description: "Projeto de autenticação fullstack com framework Next.js.",
      stack: ["Next", "Express", "TailwindCSS", "SQLite"],
      demo: "https://login-fullstack-kappa.vercel.app/signup",
      repo: "https://github.com/francinedds/login-fullstack",
      highlights: [
        "Autenticação de usuários com JWT",
        "Integração com backend Node.js",
        "Banco de dados SQLite",
      ],
    },

    // Projeto #2
    {
      title: "Akademi",
      description:
        "Projeto desenvolvido como um desafio técnico para uma fintech.",
      stack: ["Next", "TailwindCSS"],
      demo: "https://akademi-eight.vercel.app/students",
      repo: "https://github.com/francinedds/akademi",
      highlights: [
        "Roteamento de páginas Next.js",
        "Tabela com paginação",
        "Filtro do tipo dropdown",
      ],
    },

    // Projeto #3
    {
      title: "Our Health",
      description: "Blog de nutrição desenvolvido em Next.js.",
      stack: ["Next", "TailwindCSS"],
      demo: "https://nutri-blog.vercel.app/",
      repo: "https://github.com/francinedds/nutri-blog",
      highlights: [
        "Markdown para os posts",
        "Sistema de busca client-side para filtrar posts",
        "Componentização clara e clean",
      ],
    },

    // Projeto #4
    {
      title: "Calendar Moonphase",
      description: "Aplicação que exibe as fases da lua.",
      stack: ["React", "Vite", "TailwindCSS"],
      demo: "https://calendar-moonphase.vercel.app",
      repo: "https://github.com/francinedds/calendar-moonphase",
      highlights: [
        "Visualização das fases lunares",
        "Interface limpa e responsiva",
        "Desenvolvido com foco em uso em desktop",
      ],
    },
  ];

  return (
    <motion.section
      key="Projects"
      className="section"
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: -300 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-center text-2xl font-medium">
        Meus projetos recentes
      </h2>
      <p className="text-center text-sm">
        Aqui estão alguns projetos que desenvolvi.
      </p>

      <div className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-2 gap-2">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
