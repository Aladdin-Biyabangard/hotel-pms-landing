"use client";

import { cn } from "@/lib/utils";
import { forwardRef, ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "white";
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
          // Variants
          variant === "primary" &&
            "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 shadow-lg shadow-brand-600/25 hover:shadow-xl hover:shadow-brand-600/30",
          variant === "secondary" &&
            "bg-navy-900 text-white hover:bg-navy-950 focus:ring-navy-500 shadow-lg",
          variant === "outline" &&
            "border-2 border-brand-600 text-brand-600 hover:bg-brand-600 hover:text-white focus:ring-brand-500",
          variant === "ghost" &&
            "text-gray-700 hover:bg-gray-100 focus:ring-gray-300",
          variant === "white" &&
            "bg-white text-navy-900 hover:bg-gray-50 focus:ring-white shadow-lg",
          // Sizes
          size === "sm" && "px-4 py-2 text-sm gap-1.5",
          size === "md" && "px-6 py-2.5 text-sm gap-2",
          size === "lg" && "px-8 py-3.5 text-base gap-2.5",
          size === "xl" && "px-10 py-4 text-lg gap-3",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };

