"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Aplica a animação suave `.reveal` aos elementos quando entram na tela. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("is-visible");
            io.unobserve(el);
            // Depois da entrada, zera o atraso escalonado para o hover responder na hora.
            window.setTimeout(() => (el.style.transitionDelay = "0ms"), 1200);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
