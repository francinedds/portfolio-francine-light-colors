import { motion } from "framer-motion";
import {
  LinkedinLogoIcon,
  GithubLogoIcon,
  EnvelopeIcon,
  HandHeartIcon,
} from "@phosphor-icons/react";

const Contact = () => (
  <motion.section
    key="Contact"
    className="section"
    initial={{ x: 300 }}
    animate={{ x: 0 }}
    exit={{ x: -300 }}
    transition={{ duration: 0.5 }}
  >
    <h2 className="text-center text-2xl font-medium">Meus contatos</h2>
    <p className="text-center text-sm">
      Me envie uma mensagem nas redes sociais ou por email.
    </p>
    <div className="flex flex-col items-center justify-center mt-6 w-full max-w-3xl">
      <a
        href="https://www.linkedin.com/in/francinedds"
        target="_blank"
        rel="noopener noreferrer"
        className="button-social"
      >
        <LinkedinLogoIcon size={24} /> LinkedIn
      </a>
      <a
        href="https://github.com/francinedds"
        target="_blank"
        rel="noopener noreferrer"
        className="button-social"
      >
        <GithubLogoIcon size={24} /> GitHub
      </a>
      <a href="mailto:francined71@gmail.com" className="button-social">
        <EnvelopeIcon size={24} /> E-mail
      </a>
    </div>

    <div className="flex flex-col items-center justify-center  mt-40 ">
      <HandHeartIcon size={24} color="white" />
      <p className="text-xs text-white mt-2">Feito com amor por Francine.</p>
    </div>
  </motion.section>
);

export default Contact;
