"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiBriefcase, FiCalendar, FiMapPin } from "react-icons/fi";

const experiences = [
    {
        role: "Full-Stack Web Developer Intern",
        company: "Sumago Infotech Pvt. Ltd.",
        location: "Nashik, Maharashtra",
        period: "Jan 2024 – Jun 2024",
        description: [
            "Collaborated with cross-functional teams to develop and enhance web applications.",
            "Implemented agile methodologies for efficient project delivery and milestone tracking.",
            "Developed end-to-end features using React.js and maintained backend integrations.",
            "Optimized application performance and conducted rigorous debugging.",
        ],
    },
];

const Experience = () => {
    return (
        <section id="experience" className="py-24 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Experience" subtitle="Professional Trajectory" center />

                <div className="max-w-4xl mx-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Vertical Line */}
                            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent transform -translate-x-1/2" />

                            <div className={`md:flex items-center justify-between ${index % 2 === 0 ? "flex-row-reverse" : ""}`}>
                                <div className="hidden md:block w-5/12" />

                                {/* Glowing Node */}
                                <div className="absolute left-0 md:left-1/2 w-3 h-3 rounded-full bg-accent-gold transform -translate-x-1/2 mt-8 z-10 shadow-[0_0_20px_rgba(255,215,0,0.8)] border border-white/20" />

                                <GlassCard className="md:w-5/12 mb-12 relative" hoverEffect>
                                    <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl text-white pointer-events-none">
                                        <FiBriefcase />
                                    </div>

                                    <span className="inline-block py-1 px-3 mb-4 rounded-sm bg-accent-gold/10 text-accent-gold text-[10px] font-bold uppercase tracking-widest border border-accent-gold/20">
                                        Internship
                                    </span>

                                    <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{exp.role}</h3>
                                    <h4 className="text-md text-white/70 mb-6 font-medium tracking-wide">{exp.company}</h4>

                                    <div className="flex flex-col gap-2 text-xs text-text-secondary mb-6 border-b border-white/5 pb-4 font-mono uppercase tracking-wider">
                                        <span className="flex items-center gap-2"><FiMapPin className="text-accent-gold" /> {exp.location}</span>
                                        <span className="flex items-center gap-2"><FiCalendar className="text-accent-gold" /> {exp.period}</span>
                                    </div>

                                    <ul className="space-y-4">
                                        {exp.description.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed font-light">
                                                <span className="mt-2 min-w-[3px] h-[3px] rounded-full bg-accent-gold shadow-[0_0_5px_rgba(255,215,0,0.8)]" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </GlassCard>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
