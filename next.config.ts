import type { NextConfig } from "next";

/**
 * O site é exportado como arquivos estáticos (pasta `out/`), podendo ser
 * hospedado em qualquer serviço (Vercel, Netlify, Hostinger, GitHub Pages...).
 * Quando houver banco de dados/painel administrativo, basta remover
 * `output: "export"` para habilitar rotas de API e renderização no servidor.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
