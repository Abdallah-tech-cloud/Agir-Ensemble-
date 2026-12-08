"use client";
import { useState, type FormEvent } from "react";
import { CircleCheck, Info, MessageCircle, Send } from "lucide-react";
import { config } from "@/lib/config";

type Status = "idle" | "sending" | "sent" | "demo" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const connected = Boolean(config.formEndpoint);
  const number = config.whatsapp.replace(/\D/g, "");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!data.classe.trim() || !data.message.trim()) {
      setError("Indiquez votre classe et écrivez votre message.");
      return;
    }
    setError("");
    if (!connected) { setStatus("demo"); return; }
    setStatus("sending");
    try {
      const res = await fetch(config.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }

  return (
    <section id="contact" aria-labelledby="t-contact" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="t-contact" className="title">Proposez une idée</h2>
          <p className="lead">Une préoccupation, une suggestion, un projet ? Votre nom est facultatif.</p>
          {number ? (
            <a href={`https://wa.me/${number}`} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-marine text-white hover:bg-azure-dark">
              <MessageCircle aria-hidden size={18} /> Écrire sur WhatsApp
            </a>
          ) : (
            <p className="mt-6 flex gap-3 text-slate"><MessageCircle aria-hidden className="shrink-0" />Le contact WhatsApp sera ajouté ultérieurement.</p>
          )}
        </div>
        <form onSubmit={submit} onChange={() => status !== "sending" && setStatus("idle")} noValidate className="card space-y-5">
          {!connected && (
            <p className="flex gap-3 rounded-lg border border-gold bg-gold/10 p-3 text-sm">
              <Info aria-hidden size={18} className="shrink-0" />
              Formulaire en maquette : il n’est pas encore connecté, aucun message n’est transmis.
            </p>
          )}
          <label className="block font-medium">Nom (facultatif)
            <input name="nom" autoComplete="name" maxLength={80} className="field" />
          </label>
          <label className="block font-medium">Classe
            <input name="classe" required maxLength={30} className="field" />
          </label>
          <label className="block font-medium">Message
            <textarea name="message" required rows={5} maxLength={1500} className="field" />
          </label>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <button type="submit" disabled={status === "sending"} className="btn w-full bg-marine text-white hover:bg-azure-dark disabled:opacity-60">
            <Send aria-hidden size={18} /> {status === "sending" ? "Envoi en cours…" : "Envoyer ma proposition"}
          </button>
          <div role="status" aria-live="polite">
            {status === "sent" && <p className="flex gap-3 rounded-lg bg-pale p-4"><CircleCheck aria-hidden className="shrink-0" />Merci, votre proposition a bien été envoyée.</p>}
            {status === "demo" && <p className="flex gap-3 rounded-lg bg-pale p-4"><Info aria-hidden className="shrink-0" />Votre formulaire est complet, mais le message n’a pas été envoyé : la réception n’est pas encore configurée.</p>}
            {status === "error" && <p className="rounded-lg bg-red-50 p-4 text-red-800">L’envoi a échoué. Vérifiez votre connexion puis réessayez ; votre texte est conservé.</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
