import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "brand" | "accent" | "success";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase",
        variant === "default" && "bg-gray-100 text-gray-700",
        variant === "brand" &&
          "bg-brand-100 text-brand-700 border border-brand-200",
        variant === "accent" &&
          "bg-accent-100 text-accent-700 border border-accent-200",
        variant === "success" &&
          "bg-emerald-100 text-emerald-700 border border-emerald-200",
        className
      )}
    >
      {children}
    </span>
  );
}

