"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const f = () => setVisible(window.scrollY > 700);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <button type="button" aria-label="Revenir en haut de page" onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-marine text-white shadow-lg transition ${visible ? "opacity-100" : "invisible translate-y-3 opacity-0"}`}>
      <ArrowUp size={20} />
    </button>
  );
}
