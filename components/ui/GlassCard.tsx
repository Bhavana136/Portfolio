import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

const GlassCard = ({ children, className, hoverEffect = false }: GlassCardProps) => {
    return (
        <div
            className={cn(
                "glass-card rounded-xl p-8 transition-all duration-500 relative overflow-hidden group border-white/[0.08]",
                hoverEffect && "hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(255,215,0,0.1)] hover:border-accent-gold/30",
                className
            )}
        >
            {/* Premium Gradient Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Top Highlight Line */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;
