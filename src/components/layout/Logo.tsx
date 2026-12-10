/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${siteConfig.name} – página inicial`}>
      <span className={`grid size-11 place-items-center rounded-2xl ${tone === "light" ? "bg-white" : "bg-white shadow-soft ring-1 ring-mist-100"} transition-transform group-hover:-rotate-6`}>
        <img src="/brand/marca-coracao.webp" alt="" width={34} height={30} className="h-[30px] w-[34px] object-contain" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-extrabold tracking-tight ${tone === "light" ? "text-white" : "text-navy-900"}`}>
          {siteConfig.name}
        </span>
        <span className={`mt-1 block text-[11px] font-medium ${tone === "light" ? "text-mist-200" : "text-mist-600"}`}>
          {siteConfig.professionalName} · Veterinária
        </span>
      </span>
    </Link>
  );
}
