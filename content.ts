import {
  BookOpen, Palette, Users, Trophy, Megaphone, Compass, Ear, ShieldCheck,
  Handshake, Eye, HeartHandshake, Hammer, MessagesSquare,
} from "lucide-react";

export const nav = [
  { id: "vision", label: "Vision" },
  { id: "programme", label: "Programme" },
  { id: "methode", label: "Méthode" },
  { id: "valeurs", label: "Valeurs" },
  { id: "qui-suis-je", label: "Qui suis-je ?" },
  { id: "contact", label: "Proposer une idée" },
];

export const axes = [
  {
    icon: BookOpen,
    title: "Réussite et accompagnement scolaires",
    intro: "Aider chaque élève à travailler dans de meilleures conditions et à mieux s’orienter.",
    items: [
      "Proposer le retour des cours de renforcement, en concertation avec l’administration et les enseignants.",
      "Encourager les groupes d’entraide et de révision entre élèves.",
      "Faciliter la diffusion des informations sur les concours, les opportunités éducatives et l’orientation.",
    ],
  },
  {
    icon: Palette,
    title: "Vie associative, culture et talents",
    intro: "Donner aux clubs et aux talents du lycée un cadre pour avancer.",
    items: [
      "Faire un état des lieux des clubs et associations de l’établissement.",
      "Accompagner les clubs dans la préparation de leurs projets.",
      "Encourager les journées culturelles et les initiatives scientifiques, artistiques, littéraires et citoyennes.",
    ],
  },
  {
    icon: Users,
    title: "Représentation et participation des élèves",
    intro: "Faire remonter la parole des élèves et entretenir le dialogue.",
    items: [
      "Organiser des rencontres périodiques avec les délégués de classe.",
      "Mettre en place un système de collecte des propositions et préoccupations des élèves.",
      "Faciliter le dialogue entre les élèves et les interlocuteurs compétents.",
    ],
  },
  {
    icon: Trophy,
    title: "Sport, cohésion et cadre de vie",
    intro: "Se retrouver, jouer ensemble et prendre soin de notre lycée.",
    items: [
      "Encourager l’organisation d’interclasses dans un cadre adapté.",
      "Promouvoir le fair-play, la cohésion et l’esprit d’équipe.",
      "Sensibiliser les élèves au respect des locaux, des équipements et à la propreté.",
    ],
  },
  {
    icon: Megaphone,
    title: "Communication et transparence",
    intro: "Une information claire, vérifiée, et des comptes rendus réguliers.",
    items: [
      "Mettre en place un calendrier partagé des activités scolaires et associatives.",
      "Faciliter la diffusion des informations vérifiées concernant les devoirs, concours, activités et orientations.",
      "Présenter régulièrement un bilan des actions réalisées, en cours, reportées ou non retenues, avec des explications.",
    ],
  },
];

export const steps = [
  { icon: Ear, title: "Écouter", text: "Recueillir les préoccupations et propositions des élèves." },
  { icon: Hammer, title: "Agir", text: "Préparer des projets réalistes, les soumettre aux responsables compétents et mettre en œuvre ceux qui sont autorisés." },
  { icon: MessagesSquare, title: "Rendre compte", text: "Informer les élèves des avancées, des résultats et des difficultés rencontrées." },
];

export const values = [
  { icon: Compass, title: "Indépendance", text: "Porter une candidature libre, guidée par l’intérêt des élèves." },
  { icon: Ear, title: "Écoute", text: "Prendre le temps d’entendre chaque préoccupation." },
  { icon: ShieldCheck, title: "Responsabilité", text: "S’engager avec sérieux et assumer le suivi de ses actions." },
  { icon: Handshake, title: "Respect", text: "Considérer les élèves, les enseignants et l’administration." },
  { icon: Eye, title: "Transparence", text: "Expliquer ce qui avance, ce qui bloque et pourquoi." },
  { icon: HeartHandshake, title: "Solidarité", text: "Faire de l’entraide une force pour toute la communauté éducative." },
];

export const approval =
  "Les projets nécessitant des moyens ou des autorisations restent soumis à l’approbation de l’administration.";
