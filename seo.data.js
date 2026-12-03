// =========================================================
//  Données du JSON-LD (lues par Google) : formations, certification et projets.
//  ⚠️ À tenir à jour avec les pages : partials/pages/formations.html et projets.html.
//  Les valeurs communes (nom, liens, années…) viennent de site.config.js.
// =========================================================

// Établissements
export const schools = (site) => ({
  mds: {
    '@type': 'CollegeOrUniversity',
    '@id': `${site.siteUrl}/#ecole-mds`,
    name: 'My Digital School',
    address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
  },
  esebat: {
    '@type': 'CollegeOrUniversity',
    '@id': `${site.siteUrl}/#ecole-esebat`,
    name: "ESEBAT — École Supérieure d'Électricité et de Bâtiment",
    address: { '@type': 'PostalAddress', addressLocality: 'Dakar', addressCountry: 'SN' },
  },
  lycee: {
    '@type': 'HighSchool',
    '@id': `${site.siteUrl}/#ecole-lycee-diourbel`,
    name: "Lycée d'Enseignement Général de Diourbel",
    address: { '@type': 'PostalAddress', addressLocality: 'Diourbel', addressCountry: 'SN' },
  },
  anthropic: {
    '@type': 'Organization',
    '@id': `${site.siteUrl}/#anthropic-academy`,
    name: 'Anthropic Academy',
    parentOrganization: { '@type': 'Organization', name: 'Anthropic' },
  },
});

// Années « 2025 — 2027 » → { start: '2025', end: '2027' }
const years = (text) => {
  const [start, end] = String(text).split(/\s*[—–-]\s*/);
  return { start, end: end ?? start };
};

// Diplômes et certification (de la page Formations)
export const credentials = (site, school) => {
  const sio = years(site.yearsSio);
  const esat = years(site.yearsEsat);
  return [
    {
      '@type': 'EducationalOccupationalCredential',
      '@id': `${site.siteUrl}/#diplome-bts-sio`,
      name: 'BTS SIO — option SLAM (Services Informatiques aux Organisations, Solutions Logicielles et Applications Métiers)',
      credentialCategory: 'BTS (Bac+2, diplôme d’État)',
      educationalLevel: 'Bac+2',
      description: `En cours (${sio.start}-${sio.end}). Développement d'applications, bases de données et cybersécurité.`,
      recognizedBy: { '@id': school.mds['@id'] },
      temporalCoverage: `${sio.start}/${sio.end}`,
      url: `${site.siteUrl}/formations.html`,
    },
    {
      '@type': 'EducationalOccupationalCredential',
      '@id': `${site.siteUrl}/#diplome-bts-electromecanique`,
      name: 'BTS Électromécanique & Systèmes Automatisés',
      credentialCategory: 'BTS (Bac+2)',
      educationalLevel: 'Bac+2',
      description: 'Systèmes automatisés, électricité et mécanique : automatismes, électricité, maintenance.',
      recognizedBy: { '@id': school.esebat['@id'] },
      temporalCoverage: `${esat.start}/${esat.end}`,
      dateCreated: esat.end,
    },
    {
      '@type': 'EducationalOccupationalCredential',
      '@id': `${site.siteUrl}/#diplome-bac-scientifique`,
      name: 'Baccalauréat scientifique',
      credentialCategory: 'Baccalauréat',
      educationalLevel: 'Bac',
      description: 'Mathématiques et sciences physiques.',
      recognizedBy: { '@id': school.lycee['@id'] },
      dateCreated: String(site.yearsBac),
    },
    {
      '@type': 'EducationalOccupationalCredential',
      '@id': `${site.siteUrl}/#certification-claude-101`,
      name: 'Certification Claude 101',
      credentialCategory: 'Certification',
      description: "Prise en main de Claude, l'assistant d'IA d'Anthropic : IA générative et prompt engineering.",
      recognizedBy: { '@id': school.anthropic['@id'] },
      dateCreated: String(site.yearsClaude),
      url: site.claudeCertUrl,
    },
  ];
};

// Compétences (de la page Compétences)
export const skills = [
  'Développement web',
  'Gestion de bases de données',
  'Gestion du patrimoine informatique',
  'Cybersécurité',
  'HTML5',
  'CSS',
  'JavaScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'PHP',
  'Python',
  'Merise',
  'UML',
  'SQL',
  'MySQL',
  'MariaDB',
  'PostgreSQL',
  'Prisma',
  'GLPI',
  'VirtualBox',
  'Git',
  'GitHub',
  'Jira',
  'RGPD',
  'HTTPS / TLS',
  'JWT',
  'Authentification multifacteur (MFA)',
];

// Projets (de la page Projets) ; une URL « # » (à compléter) n'est pas publiée
export const projects = (site) => {
  const sio = years(site.yearsSio);
  const link = (url) => (url && url !== '#' ? { url } : {});
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${site.siteUrl}/projets.html#mds-avis`,
      name: 'MDS Avis',
      description: "Application web d'avis sur My Digital School : « Les avis de My Digital School, sans filtre. »",
      genre: 'Projet académique — BTS SIO',
      keywords: 'Next.js, Prisma, Tailwind CSS',
      temporalCoverage: `${sio.start}/${sio.end}`,
      image: `${site.siteUrl}/images/projets/mds-avis.jpg`,
      ...link(site.mdsAvisUrl),
    },
    {
      '@type': 'CreativeWork',
      '@id': `${site.siteUrl}/projets.html#app-python`,
      name: 'Application Python',
      description: 'Application en Python, programmation orientée objet.',
      genre: 'Projet académique — BTS SIO',
      keywords: 'Python, Programmation orientée objet',
      temporalCoverage: `${sio.start}/${sio.end}`,
      ...link(site.pythonAppUrl),
    },
    {
      '@type': 'CreativeWork',
      '@id': `${site.siteUrl}/projets.html#models-maps`,
      name: "Model's Map",
      description: 'Application web de scouting de mannequins : « Ta carrière de mannequin commence ici. »',
      genre: 'Projet personnel',
      keywords: 'Application web, scouting de mannequins',
      image: `${site.siteUrl}/images/projets/models-maps.jpg`,
      ...link(site.modelsMapsUrl),
    },
  ];
};
