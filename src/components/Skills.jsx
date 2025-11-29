import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SkillCard = ({ icon, title, description, delay }) => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
    return (
        <motion.div
            ref={ref}
            className="skill-card bg-slate-800/50 rounded-xl p-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: delay }}
        >
            <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-500/20
rounded-lg">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </motion.div>
    );
};
const Skills = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
    const skills = [
        {
            icon: (
                <svg className="skill-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                    viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M12 2l10 6.5v7L12 22 2 15.5v-7L12 2z"></path>
                </svg>
            ),
            title: "React.js",
            description: "Building modern, efficient user interfaces and single-page applications",
        },
        {
            icon: (
                <svg className="skill-icon" xmlns="http://www.w3.org/2000/svg" width="32" height="32"
                    viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round"
                    strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            ),
            title: "JavaScript",
            description: "Creating interactive and dynamic web experiences",
        },
        // Add more skills here
    ];
    return (
        <section id="skills" className="py-20"data-aos="zoom-out">
            <div className="container mx-auto px-4">
                <motion.h2
                    ref={ref}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                >
                    My <span className="gradient-text">Skills</span>
                </motion.h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <SkillCard
                            key={index}
                            icon={skill.icon}
                            title={skill.title}
                            description={skill.description}
                            delay={index * 0.1}
                        />
                    ))}
                    {/* Add more skill cards here */}
                </div>
            </div>
        </section>
    );
};
export default Skills;