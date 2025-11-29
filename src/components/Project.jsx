import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
const ProjectCard = ({ image, title, description, technologies, demoLink, codeLink, delay }) => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
    return (
        <motion.div
            ref={ref}
            className="project-card rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay }}
        >
            <div className="relative h-64 bg-slate-700 overflow-hidden">
                <div className="project-image w-full h-full">
                    {image}
                </div>
                <div className="project-overlay absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                        <h3 className="text-xl font-semibold mb-2">{title}</h3>
                        <p className="text-gray-300 mb-4">{technologies}</p>
                        <div className="flex justify-center space-x-4">
                            <a href={demoLink} className="px-4 py-2 bg-sky-500 rounded-full hover:bg-sky-600
transition-colors">Demo</a>
                            <a href={codeLink} className="px-4 py-2 border border-sky-500 rounded-full hover:bg-sky500/20 transition-colors">Code</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-6 bg-slate-900">
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-400">{description}</p>
            </div>
        </motion.div>
    );
};
const Projects = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
    const projects = [
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        {
            image: (
                <svg className="w-full h-full" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg">
                    <rect width="400" height="200" fill="#1e293b" />
                    <circle cx="150" cy="100" r="80" fill="#38bdf8" opacity="0.2" />
                    <circle cx="250" cy="50" r="40" fill="#818cf8" opacity="0.2" />
                    <rect x="50" y="50" width="300" height="20" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="90" width="200" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="120" width="250" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                    <rect x="50" y="150" width="150" height="15" rx="5" fill="#94a3b8" opacity="0.3" />
                </svg>
            ),
            title: "E-commerce Platform",
            description: "A full-featured online store with product catalog, cart, and checkout functionality.",
            technologies: "React, Redux, Node.js",
            demoLink: "#",
            codeLink: "#",
        },
        // Add more projects here
    ];
    return (
        <section id="projects" className="py-20 bg-slate-800/50"data-aos="zoom-out">
            <div className="container mx-auto px-4">
                <motion.h2
                    ref={ref}
                    className="text-3xl md:text-4xl font-bold mb-12 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                >
                    My <span className="gradient-text">Projects</span>
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            image={project.image}
                            title={project.title}
                            description={project.description}
                            technologies={project.technologies}
                            demoLink={project.demoLink}
                            codeLink={project.codeLink}
                            delay={index * 0.2}
                        />
                    ))}
                    {/* Add more project cards here */}
                </div>
                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <a href="#" className="btn-primary px-6 py-3 rounded-full font-medium inline-block pulse">
                        View All Projects
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
export default Projects;