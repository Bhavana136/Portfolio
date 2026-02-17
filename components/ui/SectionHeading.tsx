import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
    center?: boolean;
}

const SectionHeading = ({ title, subtitle, className, center = false }: SectionHeadingProps) => {
    return (
        <div className={cn("mb-16", center && "text-center", className)}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400">
                    {title}
                </span>
            </h2>
            {subtitle && <p className="text-text-secondary text-lg max-w-2xl mx-auto font-light">{subtitle}</p>}
            <div className={cn("h-[2px] w-16 bg-gradient-to-r from-accent-gold to-accent-orange mt-4 rounded-full", center && "mx-auto")} />
        </div>
    );
};

export default SectionHeading;
