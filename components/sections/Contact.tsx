"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiMail, FiMapPin, FiLinkedin, FiGithub } from "react-icons/fi";
import GlassButton from "@/components/ui/GlassButton";

const Contact = () => {
    return (
        <section id="contact" className="py-32 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Get In Touch" subtitle="Connect with me" center />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    <GlassCard className="text-center py-16 px-6 md:px-20 border-t-2 border-t-accent-gold/50" hoverEffect>
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent-gold/10 text-accent-gold mb-8 text-4xl border border-accent-gold/20 shadow-[0_0_30px_rgba(255,215,0,0.2)]">
                            <FiMail />
                        </div>

                        <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white tracking-tight">Let's Work Together</h3>

                        <p className="text-text-secondary mb-12 leading-relaxed font-light text-lg max-w-2xl mx-auto">
                            I'm currently looking for new opportunities. Whether you have a question or just want to say hi,
                            feel free to drop me an email or connect on LinkedIn.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
                            <ContactItem
                                icon={<FiMail />}
                                label="Email"
                                value="bhavanathakare136@gmail.com"
                                href="mailto:bhavanathakare136@gmail.com"
                            />
                            <ContactItem
                                icon={<FiLinkedin />}
                                label="LinkedIn"
                                value="Connect on LinkedIn"
                                href="https://www.linkedin.com/in/bhavana-thakare-7a55272ab/"
                            />
                            <ContactItem
                                icon={<FiGithub />}
                                label="GitHub"
                                value="Follow on GitHub"
                                href="https://github.com/bhavana136"
                            />
                            <ContactItem
                                icon={<FiMapPin />}
                                label="Location"
                                value="Pune, Maharashtra"
                                href="#"
                            />
                        </div>

                        <GlassButton
                            href="mailto:bhavanathakare136@gmail.com"
                            variant="primary"
                            className="mx-auto"
                            icon={<FiMail />}
                        >
                            Say Hello
                        </GlassButton>
                    </GlassCard>
                </motion.div>
            </div>
        </section>
    );
};

const ContactItem = ({ icon, label, value, href }: any) => (
    <a
        href={href}
        target={href.startsWith("http") ? "_blank" : "_self"}
        rel={href.startsWith("http") ? "noopener noreferrer" : ""}
        className="flex items-center space-x-4 p-4 rounded-lg bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-accent-gold/30 transition-all group text-left"
    >
        <div className="text-2xl text-white/50 group-hover:text-accent-gold transition-colors">
            {icon}
        </div>
        <div>
            <span className="block text-[10px] text-text-secondary uppercase tracking-widest mb-1">{label}</span>
            <span className="block text-sm font-medium text-white group-hover:text-accent-gold transition-colors">{value}</span>
        </div>
    </a>
);

export default Contact;
