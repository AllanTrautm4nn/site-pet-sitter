import { Container, Eyebrow } from "@/components/ui/Section";

export function PageHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-700 pb-20 pt-10 text-white sm:pb-24 sm:pt-16">
      <div className="bg-paws pointer-events-none absolute inset-0 opacity-40 invert" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-36 size-56 rounded-full bg-coral-500 opacity-90 sm:-right-24 sm:-top-24 sm:size-80" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 top-40 size-40 rounded-full bg-navy-500 max-sm:hidden" aria-hidden="true" />
      <Container className="relative">
        <Eyebrow className="!text-coral-400">{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl text-balance">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-100">{text}</p>}
      </Container>
      <svg className="absolute -bottom-px left-0 h-10 w-full text-cream" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40 C480 0 960 0 1440 40 Z" fill="currentColor" />
      </svg>
    </section>
  );
}
