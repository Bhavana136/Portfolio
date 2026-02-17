"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { FaGraduationCap } from "react-icons/fa";

const education = [
    {
        degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
        school: "TSSM's Bhivarabai Sawant College of Engineering & Research, Narhe",
        year: "Oct 2024 – Present",
        score: "CGPA: 8.91 / 10",
    },
    {
        degree: "Diploma in Information Technology",
        school: "Government Polytechnic, Nashik",
        year: "Completed: 2021",
        score: "Percentage: 86.29%",
    },
];

const Education = () => {
    return (
        <section id="education" className="py-24 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Education" subtitle="Academic Background" center />

                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <GlassCard className="h-full relative overflow-hidden group border-t-2 border-t-transparent hover:border-t-accent-gold" hoverEffect>
                                <div className="absolute -right-8 -bottom-8 opacity-[0.03] transform rotate-12 group-hover:opacity-[0.08] transition-opacity duration-500 text-white">
                                    <FaGraduationCap size={180} />
                                </div>

                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-lg bg-white/[0.03] flex items-center justify-center mb-6 text-white/40 border border-white/5 group-hover:text-accent-gold group-hover:border-accent-gold/30 transition-all duration-300">
                                        <FaGraduationCap size={24} />
                                    </div>

                                    <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-accent-gold transition-colors duration-300">
                                        {edu.degree}
                                    </h3>

                                    <p className="text-text-secondary mb-8 text-sm font-light leading-relaxed">
                                        {edu.school}
                                    </p>

                                    <div className="border-t border-white/5 pt-5 flex justify-between items-center text-xs uppercase tracking-wider font-bold">
                                        <span className="text-accent-gold bg-accent-gold/10 px-3 py-1 rounded-sm border border-accent-gold/20">{edu.score}</span>
                                        <span className="text-white/40">{edu.year}</span>
                                    </div>
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
