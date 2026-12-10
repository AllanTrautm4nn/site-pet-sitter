import Link from "next/link";
import { Container } from "@/components/ui/Section";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-mist-300">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-navy-900">Página não encontrada</h1>
      <p className="mt-3 text-muted">Parece que esse caminho fugiu do quintal.</p>
      <Link href="/" className={buttonClass("primary", "lg", "mt-8")}>Voltar ao início</Link>
    </Container>
  );
}
