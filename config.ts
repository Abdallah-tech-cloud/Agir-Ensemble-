// Réglages modifiables : images, formulaire, WhatsApp.
export const config = {
  portrait: "portrait.jpg", // remplacez le fichier public/images/portrait.jpg (format 4:5)
  logo: "logo.svg", // placez le logo officiel dans public/images puis changez ce chemin
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "221765872776",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://abdallah-tech-cloud.github.io/Agir-Ensemble-/",
};
