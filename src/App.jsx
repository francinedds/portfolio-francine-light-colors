import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowRightIcon, ArrowLeftIcon } from "@phosphor-icons/react";
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Header from './components/Header';
import './App.css';

function App() {
  const [index, setIndex] = useState(0);

  const sections = [
    <About key="About" />,
    <Projects key="Projects" />,
    <Contact key="Contact" />,
  ];

  return (
    <div className="app">
      <Header
        onNavigate={setIndex}
        currentIndex={index}
      />

      <main className="slider relative">
        <AnimatePresence mode="wait">{sections[index]}</AnimatePresence>

        <div className="nav-arrows pointer-events-none z-50">
          {index > 0 ? (
            <button
              className="arrow-button pointer-events-auto"
              onClick={() => setIndex(index - 1)}
            >
              <ArrowLeftIcon size={20} />
            </button>
          ) : (
            <div /> /* Um elemento invisível para jogar a seta da direita pro lugar certo no Flexbox */
          )}
          
          {index < sections.length - 1 ? (
            <button
              className="arrow-button pointer-events-auto"
              onClick={() => setIndex(index + 1)}
            >
              <ArrowRightIcon size={20} />
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
