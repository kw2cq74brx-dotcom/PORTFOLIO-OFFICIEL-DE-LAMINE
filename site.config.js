// =========================================================
//  Informations personnelles du portfolio
//  Chaque valeur est injectée dans les pages HTML via {{ cle }}.
//  ⚠️ Les lignes marquées « À COMPLÉTER » contiennent des valeurs d'exemple.
// =========================================================
export default {
  firstName: 'Baye Lamine',
  lastName: 'Gueye',
  fullName: 'Baye Lamine Gueye',
  role: 'Étudiant en BTS SIO — option SLAM',
  city: 'Paris, France',
  year: new Date().getFullYear(),

  // Référencement (SEO)
  // Adresse officielle du site, sans « / » final : sert aux liens canoniques, au sitemap et aux
  // aperçus de partage. À changer ici si le site passe sur un nom de domaine personnel.
  siteUrl: 'https://portfolio-officiel-de-lamine.vercel.app',
  // Date de création du site = tout premier déploiement (GitHub Pages, 1er nov. 2026 à 21 h 39) (AAAA-MM-JJ)
  launchDate: '2026-11-01',
  ogImage: 'images/og-image.jpg', // image d'aperçu 1200 × 630 (LinkedIn, WhatsApp, Google…)
  // Code « balise HTML » donné par Google Search Console (contenu de l'attribut content), vide sinon
  googleSiteVerification: 'rgnORv0cuY6ewO4g23vM_7ojOXLiz3vnNpbWyIbkdGM',

  email: 'bayelamine.gueye19@gmail.com',
  phone: '07 59 06 20 43',
  phoneLink: '+33759062043', // format international, sans espaces, pour le lien tel:
  whatsapp: '33759062043', // indicatif + numéro, sans « + » ni espaces

  // Fichiers à déposer dans /public
  photo: 'images/profil.jpg',
  photoHero: 'images/profil-hero.jpg',
  cv: 'docs/cv-baye-lamine-gueye.pdf',

  // Réseaux
  linkedin: 'https://www.linkedin.com/in/baye-lamine-gueye-b760a8341',
  github: 'https://github.com/kw2cq74brx-dotcom/PORTFOLIO-OFFICIEL-DE-LAMINE',

  // Liens des projets
  mdsAvisUrl: 'https://mds-avis-frontend.vercel.app',
  fuelMapUrl: 'https://application-essence.vercel.app',
  taverneUrl: 'https://github.com/kw2cq74brx-dotcom/TAVERNE-Tableau-de-bord-MJ', // dépôt GitHub (non déployé)
  pyBankUrl: 'https://github.com/kw2cq74brx-dotcom/PyBank-Gueye-Baye-Lamine', // dépôt GitHub (non déployé)
  swagHouseUrl: '#', // À COMPLÉTER : lien de la boutique

  // Années des formations
  yearsSio: '2025 — 2027',
  yearsEsat: '2022 — 2024',
  yearsBac: '2022',
  yearsClaude: '2026',
  // Page de vérification de mon certificat Claude 101
  claudeCertUrl: 'https://academy.claude.com/verify/cb0e75c2228d372075a6510725b82a47',
};
