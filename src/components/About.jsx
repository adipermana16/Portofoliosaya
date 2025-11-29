import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  return (
    <section id="about" className="py-20 bg-slate-800/50 "data-aos="zoom-out">
      <div className="container mx-auto px-4 ">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          ref={ref}
        >
          About <span className="gradient-text">Me</span>
        </motion.h2>
        <div className="flex flex-col md:flex-row items-center">
          <motion.div
            className="md:w-1/2 mb-10 md:mb-0"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flip-card w-64 h-64 mx-auto md:mx-0 md:ml-auto">
              <div className="flip-card-inner relative w-full h-full">
                <div className="flip-card-front absolute w-full h-full rounded-full overflow-hidden border-4border-sky-500/30">
                <img
                  src="public/me.jpg"
                  alt="profile"
                  className="flip-card w-64 h-64 mx-auto md:mx-0 md:ml-auto"
                />
                </div>
                <div className="flip-card-back absolute w-full h-full rounded-full overflow-hidden border-4
border-sky-500/30 bg-sky-500/20 flex items-center justify-center">
                  {/* <div className="text-center">
                    <h3 className="text-xl font-bold">ADI PERMANA SAPUTRA</h3>
                    <p className="text-sm">5+ Years Experience</p>
                  </div> */}
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="md:w-1/2 md:pl-12"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold mb-4">Frontend Developer & UI/UX Enthusiast</h3>
            <p className="text-gray-300 mb-6">
              I'm a passionate frontend developer with 5 years of experience creating modern web
              applications.
              I specialize in React.js and have a strong foundation in JavaScript, HTML, and CSS.
            </p>
            <p className="text-gray-300 mb-6">
              My goal is to build applications that are not only functional but also provide an amazing user
              experience. constantly learning new technologies and techniques to improve my skills.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-gray-400">Name:</p>
                <p>John Doe</p>
              </div>
              <div>
                <p className="text-gray-400">Email:</p>
                <p>john@example.com</p>
              </div>
              <div>
                <p className="text-gray-400">Location:</p>
                <p>New York, USA</p>
              </div>
              <div>
                <p className="text-gray-400">Availability:</p>
                <p>Freelance/Full-time</p>
              </div>
            </div>
            <a href="#" className="btn-primary px-6 py-3 rounded-full font-medium inline-block">
              Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default About;