/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

/**
 * Mostra uma foto se o caminho estiver configurado; caso contrário, mostra
 * a arte de reserva (`fallback`). Assim o site funciona antes das fotos reais.
 */
export function Photo({
  src,
  alt,
  className = "",
  fallback,
}: {
  src: string | null;
  alt: string;
  className?: string;
  fallback: ReactNode;
}) {
  if (!src) return <>{fallback}</>;
  return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
}
