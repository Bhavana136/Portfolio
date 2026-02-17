"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import {
    SiPython, SiJavascript, SiHtml5, SiCss3, SiReact,
    SiC, SiCplusplus, SiMysql, SiGit, SiGithub
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { FiTable } from "react-icons/fi";

const skills = [
    {
        category: "Languages & Frameworks",
        items: [
            { name: "Python", icon: SiPython },
            { name: "JavaScript", icon: SiJavascript },
            { name: "React.js", icon: SiReact },
            { name: "HTML/CSS", icon: SiHtml5 },
            { name: "Java", icon: FaJava },
            { name: "C/C++", icon: SiCplusplus },
        ],
    },
    {
        category: "Databases & Tools",
        items: [
            { name: "MySQL", icon: SiMysql },
            { name: "Git/GitHub", icon: SiGithub },
            { name: "Excel", icon: FiTable },
        ],
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Technical Proficiency" subtitle="Tools & Technologies" center />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full border-t-2 border-t-white/5 hover:border-t-accent-gold/50" hoverEffect>
                                <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                                    <h3 className="text-xl font-bold text-white uppercase tracking-widest text-sm">
                                        {skillGroup.category}
                                    </h3>
                                    <div className="w-2 h-2 rounded-full bg-accent-gold/50 shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {skillGroup.items.map((skill, i) => (
                                        <div
                                            key={i}
                                            className="flex flex-col items-center justify-center p-6 rounded-lg bg-white/[0.015] hover:bg-white/[0.04] transition-all duration-300 group border border-transparent hover:border-white/10 hover:-translate-y-1"
                                        >
                                            <skill.icon
                                                className="text-3xl mb-4 text-white/40 group-hover:text-accent-gold transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
                                            />
                                            <span className="text-xs font-semibold text-text-secondary group-hover:text-white transition-colors uppercase tracking-wider text-center">{skill.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
