import { motion } from "framer-motion";
import { CodeIcon } from "@phosphor-icons/react";

const About = () => (
  <motion.section
    key="About"
    className="section"
    initial={{ x: 300 }}
    animate={{ x: 0 }}
    exit={{ x: -300 }}
    transition={{ duration: 0.5 }}
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 md:gap-12 w-full max-w-6xl px-6 md:px-0">
      {/* Lado Esquerdo */}
      <div className="flex flex-col mt-[20px]">
        <h1 className="text-left mb-[-15px]">
          FRONT-END DEVELOPER & <br /> DESIGNER
        </h1>
        <div className="flex mb-12">
          <button className="button-cv">
            <a href="/meucv.pdf" download>
              Meu CV
            </a>
          </button>
        </div>
        <div className="flex flex-col gap-6 text-xs border-l-2 border-[#9EACD3]/30 pl-4">
          <Section
            title="Linguagens & Tecnologias"
            icon={<CodeIcon size={24} />}
            items={[
              "HTML",
              "CSS",
              "JavaScript",
              "React.js",
              "React Native",
              "Next.js",
              "TypeScript",
              "Node.js",
            ]}
          />
          <Section
            title="Frameworks & Ferramentas"
            items={["TailwindCSS", "Git & GitHub", "Figma"]}
          />
          <Section
            title="Outros conhecimentos"
            items={["UI/UX", "Design Gráfico", "Suporte Técnico", "SQLite"]}
          />
        </div>
      </div>

      {/* Lado Direito */}
      <div className="relative flex justify-center mt-16 md:mt-0">
        {/* Decoração do Fundo */}
        <div className="absolute -top-16 -right-12 md:-top-20 md:-right-16 w-[300px] h-[300px] md:w-[350px] md:h-[350px] bg-[#EDC6CB] rounded-full z-0" />

        <div className="relative flex flex-col text-left p-10 md:p-12 w-full max-w-[450px] md:h-[460px] bg-[#9EACD3] text-white z-10">
          <h2 className="text-[24px] font-medium leading-tight mb-2">
            Olá! Me chamo Francine.
          </h2>
          <p className="text-[14px] leading-relaxed tracking-[6px] mb-8">
            FRONT-END | DESIGN
          </p>
          <p className="text-sm leading-relaxed w-[230px]">
            Natural de Dois Córregos no interior de São Paulo, graduada em
            Tecnologia da Informação pela Universidade Virtual do Estado de São
            Paulo, desenvolvedora front-end com foco em React.js. <br />
            Possui conhecimentos em design, desenvolvimento de sistemas e
            suporte técnico.
          </p>

          <button className="absolute -bottom-6 right-8 bg-[#EDC6CB] text-white px-8 py-3 text-[14px] font-medium tracking-widest uppercase">
            Sobre Mim
          </button>
        </div>
      </div>
    </div>
  </motion.section>
);

const Section = ({ title, icon, items }) => (
  <div className="text-left">
    <h4 className="font-medium flex flex-col items-start gap-2">
      {icon && <span>{icon}</span>}
      {title}
    </h4>
    <div className="flex flex-wrap gap-x-3 gap-y-2">
      {items.map((item, i) => (
        <span key={i}>{item}</span>
      ))}
    </div>
  </div>
);

export default About;
