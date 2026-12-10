"use client";

import { useEffect } from "react";

/**
 * Trilha de pegadas que vai se apagando ao passar o mouse sobre qualquer card
 * marcado com a classe `paw-card`. Só reage a mouse (não a toque).
 *
 * Observação: o efeito NÃO depende da opção "reduzir movimento"/"efeitos de
 * animação" do sistema (no Windows ela costuma vir desligada e escondia a trilha).
 * A pegada só aparece e some no lugar, sem deslocamento pela tela.
 */
const STEP = 30; // distância em px entre uma pegada e outra
const SIDE = 9; // deslocamento lateral, alternando pata esquerda/direita
const BROWN = "#4a2c17"; // marrom escuro (cards claros)
const BROWN_LIGHT = "#d9a876"; // marrom claro (cards escuros, para dar contraste)

const PAW_SVG =
  '<svg viewBox="0 0 64 64" width="26" height="26" aria-hidden="true"><g fill="currentColor">' +
  '<ellipse cx="32" cy="42" rx="13" ry="11"/><ellipse cx="14" cy="27" rx="6" ry="7.5"/>' +
  '<ellipse cx="25" cy="15" rx="6" ry="7.5"/><ellipse cx="39" cy="15" rx="6" ry="7.5"/>' +
  '<ellipse cx="50" cy="27" rx="6" ry="7.5"/></g></svg>';

/** true se o fundo do card for escuro (ex.: cards azul-marinho). */
function isDark(el: Element) {
  const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
  if (!m) return false;
  const [r, g, b, a = "1"] = m;
  if (Number(a) < 0.5) return false;
  return 0.299 * +r + 0.587 * +g + 0.114 * +b < 110;
}

export function PawTrail() {
  useEffect(() => {
    let last: { x: number; y: number } | null = null;
    let left = true;
    const tone = new WeakMap<Element, string>();

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const card = (e.target as Element | null)?.closest?.(".paw-card");
      if (!card) {
        last = null;
        return;
      }
      if (!last) {
        last = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      if (Math.hypot(dx, dy) < STEP) return;

      // A pegada "aponta" para onde o mouse vai.
      const angle = Math.atan2(dy, dx);
      const offset = left ? -SIDE : SIDE;
      left = !left;

      let color = tone.get(card);
      if (!color) {
        color = isDark(card) ? BROWN_LIGHT : BROWN;
        tone.set(card, color);
      }

      const paw = document.createElement("span");
      paw.className = "paw-print";
      paw.innerHTML = PAW_SVG;
      paw.style.color = color;
      paw.style.left = `${e.clientX - Math.sin(angle) * offset}px`;
      paw.style.top = `${e.clientY + Math.cos(angle) * offset}px`;
      paw.style.setProperty("--paw-rot", `${(angle * 180) / Math.PI + 90}deg`);
      document.body.appendChild(paw);
      // Remove pelo fim da animação e, por garantia, por tempo.
      const remove = () => paw.remove();
      paw.addEventListener("animationend", remove, { once: true });
      window.setTimeout(remove, 1600);

      last = { x: e.clientX, y: e.clientY };
    };

    const onScroll = () => (last = null);

    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.querySelectorAll(".paw-print").forEach((el) => el.remove());
    };
  }, []);
  return null;
}
