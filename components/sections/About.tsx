"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiMapPin, FiMail, FiAward, FiBriefcase, FiUser } from "react-icons/fi";

const About = () => {
    return (
        <section id="about" className="py-24 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="About Me" subtitle="Professional Profile" center />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-4"
                    >
                        <GlassCard className="h-full flex flex-col items-center text-center border-t-2 border-t-accent-gold/20">
                            <div className="w-32 h-32 rounded-full border border-white/10 p-2 mb-6 relative">
                                <div className="absolute inset-0 rounded-full bg-accent-gold/5 blur-xl"></div>
                                <div className="w-full h-full rounded-full bg-secondary overflow-hidden relative flex items-center justify-center border border-white/5">
                                    <FiUser className="text-5xl text-accent-gold" />
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-white tracking-tight">Bhavana Thakare</h3>
                            <p className="text-accent-gold mb-8 font-medium tracking-widest text-xs uppercase border px-3 py-1 rounded-full border-accent-gold/20 bg-accent-gold/5">Full-Stack Developer</p>

                            <div className="space-y-6 w-full text-left border-t border-white/5 pt-8">
                                <InfoItem icon={<FiMapPin />} label="Based In" value="Pune, Maharashtra" />
                                <InfoItem icon={<FiMail />} label="Email" value="bhavanathakare136@gmail.com" />
                                <InfoItem icon={<FiAward />} label="Education" value="B.E. Computer Engineering" />
                                <InfoItem icon={<FiBriefcase />} label="Experience" value="Full-Stack Internship" />
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Summary Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:col-span-8"
                    >
                        <GlassCard className="h-full flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-gold/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                            <h3 className="text-xl font-bold mb-8 text-white flex items-center relative z-10">
                                <span className="w-1 h-6 bg-accent-gold mr-4 shadow-[0_0_10px_rgba(255,215,0,0.5)]"></span>
                                Professional Summary
                            </h3>

                            <div className="space-y-6 text-text-secondary text-lg leading-relaxed font-light relative z-10">
                                <p>
                                    Aspiring Computer Engineer with hands-on experience in full-stack development,
                                    React.js, Python, and Excel. Completed a 6-month internship at Sumago Infotech
                                    Pvt. Ltd., gaining real-world exposure to software development and agile practices.
                                </p>
                                <p>
                                    Strong problem-solving foundation from a Diploma in IT, with a passion for building
                                    scalable solutions and contributing to innovative projects. I am constantly learning
                                    new technologies and striving to write clean, efficient, and maintainable code.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-10 relative z-10">
                                <StatCard number="8.91" label="CGPA (B.E.)" />
                                <StatCard number="6+" label="Months Experience" />
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const InfoItem = ({ icon, label, value }: any) => (
    <div className="flex items-center space-x-4 group">
        <div className="text-white/40 text-xl group-hover:text-accent-gold transition-colors duration-300 bg-white/5 p-2 rounded-md">{icon}</div>
        <div>
            <span className="block text-text-secondary text-[10px] uppercase tracking-wider mb-0.5">{label}</span>
            <span className="block text-white font-medium text-sm text-wrap break-all">{value}</span>
        </div>
    </div>
);

const StatCard = ({ number, label }: any) => (
    <div className="bg-white/[0.02] rounded-lg p-6 border border-white/5 text-center hover:bg-white/[0.04] transition-all hover:-translate-y-1 hover:border-accent-gold/20">
        <div className="text-4xl font-bold text-accent-gold mb-2 drop-shadow-[0_0_10px_rgba(255,215,0,0.3)]">{number}</div>
        <div className="text-[10px] text-text-secondary uppercase tracking-widest font-semibold">{label}</div>
    </div>
);

export default About;
