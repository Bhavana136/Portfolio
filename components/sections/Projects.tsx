"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiGithub, FiExternalLink, FiCode } from "react-icons/fi";
import GlassButton from "@/components/ui/GlassButton";

const projects = [
    {
        title: "Library Management System",
        description: "A comprehensive full-stack web application designed for efficient library operations management.",
        tech: ["React", "TypeScript", "Node.js", "MySQL"],
        github: "https://github.com/bhavana136",
        demo: "#",
    },
    // Add more placeholders if needed
];

const Projects = () => {
    return (
        <section id="projects" className="py-32 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Selected Projects" subtitle="Technical Consideration" center />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full flex flex-col group p-0 overflow-hidden" hoverEffect>
                                <div className="relative h-56 overflow-hidden bg-black/40 border-b border-white/[0.05]">
                                    <div className="absolute inset-0 flex items-center justify-center text-6xl text-white/[0.03] group-hover:text-accent-gold/20 transition-all duration-500 scale-100 group-hover:scale-110">
                                        <FiCode />
                                    </div>
                                    {/* Overlay for professional look */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />

                                    <div className="absolute bottom-4 left-6 right-6 flex justify-between items-end">
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((t, i) => (
                                                <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-accent-gold/80 bg-accent-gold/10 px-2 py-1 rounded-sm backdrop-blur-md border border-accent-gold/20">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 flex-grow flex flex-col">
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="text-xl font-bold text-white group-hover:text-accent-gold transition-colors duration-300">{project.title}</h3>
                                        <div className="flex gap-3">
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white/40 hover:text-white transition-colors"
                                            >
                                                <FiGithub size={20} />
                                            </a>
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-white/40 hover:text-white transition-colors"
                                            >
                                                <FiExternalLink size={20} />
                                            </a>
                                        </div>
                                    </div>

                                    <p className="text-text-secondary text-sm leading-relaxed flex-grow font-light mb-8">
                                        {project.description}
                                    </p>

                                    <div className="mt-auto">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            className="text-xs font-bold text-accent-gold uppercase tracking-widest hover:underline decoration-accent-gold/50 underline-offset-4"
                                        >
                                            View Case Study &rarr;
                                        </a>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-20">
                    <GlassButton href="https://github.com/bhavana136" variant="secondary" icon={<FiGithub />}>
                        View Full Portfolio on GitHub
                    </GlassButton>
                </div>
            </div>
        </section>
    );
};

export default Projects;
