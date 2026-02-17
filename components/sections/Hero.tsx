"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import GlassButton from "@/components/ui/GlassButton";

const Typewriter = ({ text, delay = 0 }: { text: string; delay?: number }) => {
    const [currentText, setCurrentText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (text && currentIndex === 0) {
            setCurrentText("");
        }

        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setCurrentText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, 50);
            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text]);

    return <span>{currentText}</span>;
};

const Hero = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
            {/* Background Lighting Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-gold/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-orange/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm mb-8">
                        <span className="w-2 h-2 rounded-full bg-accent-gold animate-pulse"></span>
                        <span className="text-accent-gold text-xs font-bold tracking-[0.2em] uppercase">Open to Work</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tighter text-white leading-tight whitespace-nowrap">
                        BHAVANA <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#FF8C00] glow-text">THAKARE</span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-xl md:text-2xl text-text-secondary mb-10 h-8 font-light tracking-wide"
                >
                    <Typewriter text="Building Scalable Solutions & Modern Web Experiences" />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="text-text-secondary max-w-2xl mx-auto mb-12 text-lg leading-relaxed font-light"
                >
                    Aspiring Computer Engineer with strong foundations in React.js, Python, and Full-Stack Development.
                    Focused on creating clean, efficient, and user-centric digital solutions.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.0, duration: 0.8 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <GlassButton href="#projects" variant="primary" icon={<FiArrowRight />}>
                        View Implementation
                    </GlassButton>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="mt-16 flex justify-center gap-8"
                >
                    <SocialIcon href="https://www.linkedin.com/in/bhavana-thakare-7a55272ab/" icon={<FiLinkedin />} />
                    <SocialIcon href="https://github.com/bhavana136" icon={<FiGithub />} />
                    <SocialIcon href="mailto:bhavanathakare136@gmail.com" icon={<FiMail />} />
                </motion.div>
            </div>
        </section>
    );
};

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/50 hover:text-accent-gold text-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,215,0,0.5)] p-2 rounded-full hover:bg-white/[0.03]"
    >
        {icon}
    </a>
);

export default Hero;
