import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Project';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProgressBar from './components/ProgressBar';
import { ActiveSectionContextProvider } from "./components/ActiveSectionContext";


import './index.css';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true
    });

    const handleAnchorClick = (e) => {
      const target = e.target;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();

        const targetId = target.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="App">
      <AnimatedBackground className="relative z-10" />
      <CustomCursor />
      <ProgressBar />
      <Header />
      <Hero data-aos="zoom-in" />
      <About data-aos="zoom-in" />
      <Skills data-aos="zoom-in" />
      <Projects data-aos="zoom-in" />
      <ActiveSectionContextProvider>
        <Contact />
      </ActiveSectionContextProvider>
      <Footer />
    </div>
  );
}

export default App;
