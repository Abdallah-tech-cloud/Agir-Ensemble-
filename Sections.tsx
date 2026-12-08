import { Check, Info } from "lucide-react";
import { approval, axes, steps, values } from "@/lib/content";
import { config } from "@/lib/config";
import { Reveal } from "./Reveal";

export function Presentation() {
  return (
    <section aria-labelledby="t-presentation" className="section">
      <Reveal className="wrap grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <h2 id="t-presentation" className="title">Une candidature au service des élèves</h2>
        <div className="space-y-4 text-lg leading-relaxed text-slate">
          <p>Je me présente en candidat indépendant avec un programme en cinq axes : la réussite scolaire, la vie associative, la représentation des élèves, le sport et le cadre de vie, la communication.</p>
          <p>Ma méthode est simple : écouter, agir dans le cadre autorisé, puis rendre compte.</p>
        </div>
      </Reveal>
    </section>
  );
}

export function Vision() {
  return (
    <section id="vision" aria-labelledby="t-vision" className="section bg-pale">
      <Reveal className="wrap max-w-4xl text-center">
        <h2 id="t-vision" className="title">Ma vision</h2>
        <div aria-hidden className="mx-auto mt-6 h-3 w-3 rotate-45 bg-gold" />
        <blockquote className="mt-8 font-display text-[1.7rem] leading-[1.4] sm:text-4xl sm:leading-[1.35]">
          « Contribuer à une vie scolaire plus participative, dynamique et solidaire, en faisant du Gouvernement scolaire un cadre de représentation des élèves, de dialogue avec l’administration et de réalisation de projets utiles à la communauté éducative. »
        </blockquote>
      </Reveal>
    </section>
  );
}

export function Programme() {
  return (
    <section id="programme" aria-labelledby="t-programme" className="section">
      <div className="wrap">
        <h2 id="t-programme" className="title">Mon programme</h2>
        <p className="lead">Cinq axes, quinze engagements.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {axes.map(({ icon: Icon, title, intro, items }, i) => (
            <Reveal key={title} delay={(i % 3) * 70} className={`${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "md:col-span-2" : ""}`}>
              <article className="card flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-marine text-white"><Icon aria-hidden size={22} /></span>
                  <span className="font-display text-lg text-slate">Axe {i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">{title}</h3>
                <p className="mt-2 text-slate">{intro}</p>
                <ul className="mt-5 space-y-3 border-t border-marine/10 pt-5">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed">
                      <Check aria-hidden size={18} className="mt-1 shrink-0 text-azure" /><span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex gap-3 rounded-lg bg-pale p-4 leading-relaxed"><Info aria-hidden size={20} className="mt-0.5 shrink-0" />{approval}</p>
      </div>
    </section>
  );
}

export function Methode() {
  return (
    <section id="methode" aria-labelledby="t-methode" className="section bg-marine text-white">
      <div className="wrap">
        <h2 id="t-methode" className="title">Ma méthode de travail</h2>
        <p className="mt-3 max-w-xl text-lg text-sky">Une démarche sérieuse et responsable, en trois étapes.</p>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 110}>
                <div className="flex items-center gap-4 border-t border-white/25 pt-6">
                  <span className="font-display text-5xl text-gold">{i + 1}</span>
                  <Icon aria-hidden className="ml-auto text-sky" />
                </div>
                <h3 className="mt-4 font-display text-3xl">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/85">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Valeurs() {
  return (
    <section id="valeurs" aria-labelledby="t-valeurs" className="section">
      <div className="wrap">
        <h2 id="t-valeurs" className="title">Mes valeurs</h2>
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group flex gap-4 border-t border-marine/15 py-6">
              <Icon aria-hidden className="mt-1 shrink-0 text-azure transition-transform group-hover:-translate-y-1" />
              <div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed text-slate">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function QuiSuisJe() {
  return (
    <section id="qui-suis-je" aria-labelledby="t-qui" className="section bg-pale">
      <Reveal className="wrap grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <img src={config.portrait} alt="Mohamed Abdalla Sall" width={800} height={1000} loading="lazy"
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded-xl object-cover object-top" />
        <div>
          <h2 id="t-qui" className="title">Qui suis-je ?</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            <p>Je suis Mohamed Abdalla Sall, candidat indépendant à la présidence du Gouvernement scolaire du Lycée Galandou Diouf pour l’année 2026-2027. Ma candidature repose sur une conviction : la vie scolaire peut progresser lorsque les élèves sont écoutés, représentés et associés aux initiatives qui concernent leur établissement.</p>
            <p>Je souhaite contribuer à un Gouvernement scolaire actif, responsable et proche des préoccupations des élèves.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-marine py-12 pb-24 text-white">
      <div className="wrap space-y-3 text-center">
        <p className="font-display text-3xl italic">« Labeur Gemme Diadème »</p>
        <p>Mohamed Abdalla Sall, candidat indépendant, 2026-2027</p>
        <p className="mx-auto max-w-xl text-sm text-sky">Site de campagne personnel du candidat. {approval}</p>
      </div>
    </footer>
  );
}
