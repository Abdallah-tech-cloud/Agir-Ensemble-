import { config } from "@/lib/config";

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-marine pt-16 text-white">
      <div className="wrap grid items-end gap-10 pt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pt-20">
        <div className="intro self-center lg:pb-20">
          <p className="text-sky">Candidat indépendant à la présidence du Gouvernement scolaire</p>
          <h1 className="mt-4 font-display text-[clamp(3.1rem,14vw,6.5rem)] font-medium leading-[0.95] tracking-tight">
            Mohamed Abdalla Sall
          </h1>
          <p className="mt-5 text-lg">Lycée Galandou Diouf, année scolaire 2026-2027</p>
          <p className="mt-8 border-l-2 border-gold pl-4 font-display text-2xl leading-snug sm:text-3xl">
            <span className="block">Une vision.</span>
            <span className="block">Des engagements.</span>
            <span className="block">Des réalisations.</span>
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#programme" className="btn bg-white text-marine hover:bg-pale">Découvrir mon programme</a>
            <a href="#vision" className="btn border border-white/45 hover:border-white hover:bg-white/10">Comprendre ma vision</a>
          </div>
        </div>
        <figure className="mx-auto w-full max-w-sm self-end lg:max-w-md">
          <div className="rounded-t-[6.6rem] border border-b-0 border-gold/70 p-2.5 pb-0">
            <img src={config.portrait} alt="Portrait de Mohamed Abdalla Sall" width={800} height={1000}
              fetchPriority="high" className="aspect-[4/5] w-full rounded-t-[6rem] object-cover object-top" />
          </div>
        </figure>
      </div>
      <p className="border-t border-white/15 py-4 text-center font-display text-lg italic text-sky">« Labeur Gemme Diadème »</p>
    </section>
  );
}
