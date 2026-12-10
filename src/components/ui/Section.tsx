import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-coral-600 ${className}`}>
      <span className="h-px w-6 bg-coral-500" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  id,
  tone = "light",
}: {
  tone?: "light" | "dark" | "orange";
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  id?: string;
}) {
  return (
    <div className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Eyebrow className={tone === "dark" ? "!text-coral-400" : tone === "orange" ? "!text-navy-900 [&>span]:!bg-navy-900" : "!text-coral-600"}>
        {eyebrow}
      </Eyebrow>
      <h2
        id={id}
        className={`mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl text-balance ${tone === "dark" ? "text-white" : "text-navy-900"}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg text-pretty ${tone === "dark" ? "text-navy-100" : tone === "orange" ? "text-navy-900/80" : "text-muted"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
