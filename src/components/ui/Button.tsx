import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none text-center";

const variants: Record<Variant, string> = {
  primary: "bg-navy-600 text-white shadow-soft hover:bg-navy-700 hover:shadow-lift hover:-translate-y-0.5",
  secondary: "bg-white text-navy-700 ring-1 ring-navy-100 hover:ring-navy-500/40 hover:bg-navy-50",
  whatsapp: "bg-whats text-white shadow-soft hover:bg-whats-dark hover:shadow-lift hover:-translate-y-0.5",
  ghost: "text-navy-600 hover:bg-navy-50",
  light: "bg-white text-navy-700 shadow-soft hover:-translate-y-0.5 hover:shadow-lift",
};

const sizes = { md: "px-5 py-3 text-[15px]", lg: "px-7 py-4 text-base", sm: "px-4 py-2 text-sm" };

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`;
}

type LinkProps = {
  href: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant, size, className = "", children, external, ...rest }: LinkProps) {
  const cls = buttonClass(variant, size, className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
