"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/content";
import { config } from "@/lib/config";

export function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let current = "";
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) current = id;
      }
      setActive(current);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-marine/10 bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#accueil" onClick={() => setOpen(false)} className="flex items-center gap-3">
          <img src={config.logo} alt="Logo du Lycée Galandou Diouf" width={40} height={40} className="h-10 w-10 object-contain" />
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold">Mohamed Abdalla Sall</span>
            <span className="block text-xs text-slate">Lycée Galandou Diouf</span>
          </span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "location" : undefined}
              className="nav-link text-sm font-medium">{n.label}</a>
          ))}
        </nav>
        <button type="button" className="-mr-2 p-2 lg:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-marine/10 bg-white lg:hidden">
          <ul className="wrap py-2">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block border-b border-marine/5 py-3.5 font-medium">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div aria-hidden className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
