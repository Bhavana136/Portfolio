import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="glass-nav border-t border-white/5 py-12 mt-20 relative z-10">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl font-bold text-white mb-6 font-mono tracking-tighter">
                    Bhavana<span className="text-accent-gold">.Dev</span>
                </h2>

                <div className="flex justify-center items-center space-x-8 mb-8">
                    <SocialLink href="https://www.linkedin.com/in/bhavana-thakare-7a55272ab/" icon={<FaLinkedin />} />
                    <SocialLink href="https://github.com/bhavana136" icon={<FaGithub />} />
                    <SocialLink href="mailto:bhavanathakare136@gmail.com" icon={<FaEnvelope />} />
                </div>

                <p className="text-text-secondary text-sm mb-2">
                    &copy; {new Date().getFullYear()} Bhavana Thakare. All rights reserved.
                </p>
                <p className="text-text-secondary text-xs opacity-50">
                    Built with Next.js, Tailwind CSS & Framer Motion
                </p>
            </div>
        </footer>
    );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-text-secondary hover:text-accent-gold text-2xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-110"
    >
        {icon}
    </a>
);

export default Footer;
