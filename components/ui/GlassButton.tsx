"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassButtonProps {
    children: ReactNode;
    onClick?: () => void;
    variant?: "primary" | "secondary";
    className?: string;
    icon?: ReactNode;
    href?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

const GlassButton = ({
    children,
    onClick,
    variant = "primary",
    className,
    icon,
    href,
    type = "button",
    disabled = false
}: GlassButtonProps) => {
    const baseStyles = "relative px-8 py-3 rounded-full font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-accent-gold/10 text-accent-gold border border-accent-gold/50 hover:bg-accent-gold hover:text-black hover:shadow-[0_0_20px_rgba(255,215,0,0.4)]",
        secondary: "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/30 backdrop-blur-md",
    };

    const content = (
        <>
            <span className="relative z-10 flex items-center gap-2">
                {children}
                {icon && <span className="group-hover:translate-x-1 transition-transform">{icon}</span>}
            </span>
            {/* Shine Effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent z-0" />
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                target={href.startsWith("http") ? "_blank" : "_self"}
                rel={href.startsWith("http") ? "noopener noreferrer" : ""}
                className={cn(baseStyles, variants[variant], className)}
            >
                {content}
            </a>
        );
    }

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            type={type}
            disabled={disabled}
            className={cn(baseStyles, variants[variant], className)}
        >
            {content}
        </motion.button>
    );
};

export default GlassButton;
