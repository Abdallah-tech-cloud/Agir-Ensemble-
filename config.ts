// Réglages modifiables : images, formulaire, WhatsApp.
export const config = {
  portrait: "/images/portrait.jpg", // remplacez le fichier public/images/portrait.jpg (format 4:5)
  logo: "/images/logo.svg", // placez le logo officiel dans public/images puis changez ce chemin
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",
};
