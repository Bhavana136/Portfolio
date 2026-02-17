"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiMail } from "react-icons/fi";
import { cn } from "@/lib/utils";
import GlassButton from "@/components/ui/GlassButton";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
            const sections = [...navLinks, { name: "Contact", href: "#contact" }].map(link => link.href.substring(1));
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                    }
                }
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-transparent",
                scrolled ? "glass-nav py-4" : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <Link href="#home" className="text-2xl font-bold font-mono tracking-tighter hover:scale-105 transition-transform">
                    <span className="text-white">Bhavana</span>
                    <span className="text-accent-gold">.Dev</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-sm font-medium transition-all duration-300 relative group",
                                activeSection === link.href.substring(1)
                                    ? "text-white"
                                    : "text-text-secondary hover:text-white"
                            )}
                        >
                            {link.name}
                            <span className={cn(
                                "absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-gold transition-all duration-300 group-hover:w-full",
                                activeSection === link.href.substring(1) && "w-full"
                            )} />
                        </Link>
                    ))}

                    <GlassButton
                        href="#contact"
                        variant="primary"
                        className="px-6 py-2 text-sm h-10 min-h-0"
                        icon={<FiMail />}
                    >
                        Contact
                    </GlassButton>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full glass-nav border-t border-white/5 md:hidden flex flex-col items-center py-8 space-y-6 shadow-2xl bg-black/95"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "text-lg font-medium transition-colors hover:text-accent-gold",
                                    activeSection === link.href.substring(1)
                                        ? "text-accent-gold"
                                        : "text-text-secondary"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <GlassButton
                            href="#contact"
                            variant="primary"
                            onClick={() => setIsOpen(false)}
                            icon={<FiMail />}
                        >
                            Contact Me
                        </GlassButton>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
