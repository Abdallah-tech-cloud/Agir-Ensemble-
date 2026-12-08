# Site de campagne — Mohamed Abdalla Sall (2026-2027)

Next.js, TypeScript, Tailwind CSS, Lucide React. Les animations sont en CSS (pas de Framer Motion, pour un chargement plus rapide).

## Lancer en local
Installez Node.js 20.9 ou plus récent, puis :

    npm install
    npm run dev

Ouvrez http://localhost:3000. Pour générer la version finale : `npm run build` (dossier `out/`).

## Déployer sur Vercel
1. Créez un dépôt GitHub et envoyez-y le contenu de ce dossier (sans `node_modules`).
2. Sur vercel.com : « Add New », « Project », importez le dépôt.
3. Vercel détecte Next.js ; cliquez sur « Deploy ».

## Remplacer le portrait et le logo
- Portrait : remplacez `public/images/portrait.jpg` (format 4:5, idéalement 800 × 1000 px).
- Logo : ajoutez `public/images/logo.png`, puis dans `lib/config.ts` mettez `logo: "/images/logo.png"`.

## Formulaire, WhatsApp, référencement
Dans Vercel (Settings, Environment Variables), puis redéployez :

- `NEXT_PUBLIC_FORM_ENDPOINT` : adresse d'un service de réception acceptant du JSON (par exemple Formspree). Vide : le formulaire s'affiche comme maquette. Testez un envoi réel avant de diffuser le site.
- `NEXT_PUBLIC_WHATSAPP` : numéro au format international, chiffres uniquement. Il sera visible publiquement.
- `NEXT_PUBLIC_SITE_URL` : adresse publique du site (aperçu lors des partages).

## Modifier les textes
Programme, méthode et valeurs : `lib/content.ts`. Autres sections : `components/`.
