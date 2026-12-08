import { Header } from "./Header";
import { Hero } from "./Hero";
import { Presentation, Vision, Programme, Methode, Valeurs, QuiSuisJe, Footer } from "./Sections";
import { Contact } from "./Contact";
import { BackToTop } from "./BackToTop";

export function Site() {
  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:p-3">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero /><Presentation /><Vision /><Programme /><Methode /><Valeurs /><QuiSuisJe /><Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
