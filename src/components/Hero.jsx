import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16" data-aos="zoom-out" >
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div
            className="md:w-1/2 mb-10 md:mb-0"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">
                <Typewriter
                  words={['Adi Permana Saputra']}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={100}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </motion.h1>
            <div className="overflow-hidden h-12 mb-6">
              <h2 className="text-2xl md:text-3xl text-gray-400 typing-text">
                Frontend Developer
              </h2>
            </div>
            <p className="text-gray-300 mb-8">
              I create beautiful and functional web experiences with modern technologies.
              Passionate about clean code and user-friendly interfaces.
            </p>
            <div className="flex space-x-4">
              <a href="#contact" className="btn-primary px-6 py-3 rounded-full font-medium">
                Contact Me
              </a>
              <a href="#projects" className="px-6 py-3 rounded-full border border-gray-600
hover:border-white transition-colors shake">
                View Work
              </a>
            </div>
          </motion.div>

          <motion.div
  className="md:w-1/2 flex justify-center relative"
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
>
  <motion.div
    className="relative cursor-pointer"
    style={{ perspective: 1000 }}
    onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = (y / rect.height) * -15;
      const rotateY = (x / rect.width) * 15;

      e.currentTarget.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg)";
    }}
  >
    {/* Glow besar */}
    <div className="absolute inset-0 w-72 h-72 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 blur-2xl rounded-3xl"></div>

    {/* Floating Card */}
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative w-72 h-72 p-[3px] rounded-3xl bg-gradient-to-br from-white/40 to-white/10 backdrop-blur-xl shadow-2xl overflow-hidden"
    >
      <img
        src="public/me.jpg"
        alt="profile"
        className="w-full h-full rounded-3xl object-cover"
      />
    </motion.div>
  </motion.div>

  {/* Gear tetap */}
  <svg
    className="rotating-gear absolute -bottom-10 -left-10 text-purple-500/20"
    width="80"
    height="80"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M14.31 8l5.74 9.94"></path>
    <path d="M9.69 8h10.61"></path>
    <path d="M7.38 12l5.74-9.94"></path>
    <path d="M7.38 12l5.74 9.94"></path>
    <path d="M9.69 16L3.95 6.06"></path>
    <path d="M14.31 16H3.7"></path>
  </svg>
</motion.div>

        </div>
      </div>
    </section>
  );
};
export default Hero;