import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "cyan" | "outline";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" &&
          "bg-white/10 text-white/80 backdrop-blur-sm border border-white/10",
        variant === "cyan" &&
          "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
        variant === "outline" &&
          "border border-white/20 text-white/60",
        className
      )}
    >
      {children}
    </span>
  );
}
