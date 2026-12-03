// =========================================================
//  Référencement (SEO) — plugin Vite
//  Pour chaque page .html :
//    - lien canonique, consignes aux robots, aperçus de partage (Open Graph, X/Twitter)
//      construits à partir du <title> et de la meta description déjà écrits dans la page ;
//    - données structurées JSON-LD (personne, site, page, fil d'Ariane) lues par Google.
//  Au build : sitemap.xml (date de mise à jour de chaque page) et robots.txt dans dist/.
//  En développement, /sitemap.xml et /robots.txt sont servis de la même façon.
//  Les réglages (adresse du site, date de mise en ligne…) sont dans site.config.js.
// =========================================================
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { credentials, projects, schools, skills } from './seo.data.js';

const NOT_FOUND = '404';

const PAGE_NAMES = {
  index: 'Accueil',
  'a-propos': 'À propos',
  formations: 'Formations',
  competences: 'Compétences',
  experiences: 'Expériences',
  projets: 'Projets',
  veille: 'Veille informatique',
  synthese: 'Tableau de synthèse',
  contact: 'Contact',
};

const escapeAttr = (text) =>
  String(text).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Le texte d'une page est déjà échappé en HTML : on le décode avant de le ré-échapper
const decodeHtml = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const day = (date) => date.toISOString().slice(0, 10);

export default function seo({ site, root, pages }) {
  const siteUrl = site.siteUrl.replace(/\/+$/, '');
  const absolute = (path) => `${siteUrl}/${path.replace(/^\.?\//, '')}`;
  const pageUrl = (page) => (page === 'index' ? `${siteUrl}/` : `${siteUrl}/${page}.html`);
  const launch = new Date(`${site.launchDate}T00:00:00Z`);

  // Fichiers dont dépend le contenu d'une page (l'accueil reprend toutes les autres)
  const sourcesOf = (page) =>
    page === 'index'
      ? ['index.html', 'partials/pages']
      : [`${page}.html`, `partials/pages/${page}.html`].filter((file) => existsSync(resolve(root, file)));

  // Dernière mise à jour d'une page : date du dernier commit qui touche ses fichiers,
  // à défaut (hors dépôt git) date de modification des fichiers. Jamais avant la mise en ligne.
  const cache = new Map();
  const lastModified = (page) => {
    if (cache.has(page)) return cache.get(page);
    const files = sourcesOf(page);
    let date = null;
    try {
      const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], {
        cwd: root,
        encoding: 'utf-8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim();
      if (out) date = new Date(out);
    } catch {
      // git absent : on se rabat sur les fichiers
    }
    if (!date) date = new Date(Math.max(...files.map((file) => statSync(resolve(root, file)).mtimeMs)));
    if (date < launch) date = launch;
    cache.set(page, date);
    return date;
  };

  const indexable = () => pages.filter((page) => page !== NOT_FOUND);
  const siteModified = () => new Date(Math.max(...indexable().map((page) => lastModified(page).getTime())));

  const githubProfile = (() => {
    try {
      const url = new URL(site.github);
      return `${url.origin}/${url.pathname.split('/')[1]}`;
    } catch {
      return null;
    }
  })();

  function structuredData(page, title, description) {
    const url = pageUrl(page);
    const school = schools({ ...site, siteUrl });
    const diplomas = credentials({ ...site, siteUrl }, school);
    const person = {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: site.fullName,
      givenName: site.firstName,
      familyName: site.lastName,
      jobTitle: site.role,
      description:
        "Étudiant en BTS SIO option SLAM et développeur web full stack en devenir. Issu d'une formation en " +
        'Électromécanique & Systèmes Automatisés, il conçoit des applications modernes, sécurisées et pensées ' +
        "pour leurs utilisateurs, de la base de données jusqu'à l'interface.",
      url: `${siteUrl}/`,
      image: absolute(site.photo),
      email: `mailto:${site.email}`,
      telephone: site.phoneLink,
      address: { '@type': 'PostalAddress', addressLocality: 'Paris', addressCountry: 'FR' },
      // École actuelle, puis établissements où il a obtenu ses diplômes
      affiliation: { '@id': school.mds['@id'] },
      alumniOf: [{ '@id': school.esebat['@id'] }, { '@id': school.lycee['@id'] }],
      hasCredential: diplomas.map((diploma) => ({ '@id': diploma['@id'] })),
      knowsAbout: skills,
      sameAs: [site.linkedin, githubProfile].filter(Boolean),
    };
    const website = {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: `${site.fullName} — Portfolio`,
      inLanguage: 'fr-FR',
      author: { '@id': person['@id'] },
      publisher: { '@id': person['@id'] },
      dateCreated: site.launchDate,
      datePublished: site.launchDate,
      dateModified: day(siteModified()),
    };
    const webpage = {
      '@type': page === 'index' ? 'ProfilePage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'fr-FR',
      isPartOf: { '@id': website['@id'] },
      about: { '@id': person['@id'] },
      ...(page === 'index' && { mainEntity: { '@id': person['@id'] } }),
      primaryImageOfPage: { '@type': 'ImageObject', url: absolute(site.ogImage), width: 1200, height: 630 },
      datePublished: site.launchDate,
      dateModified: day(lastModified(page)),
    };
    const graph = [person, ...Object.values(school), ...diplomas, website, webpage];

    // Projets : sur l'accueil et sur la page Projets (dont ils sont le sujet principal)
    if (page === 'index' || page === 'projets') {
      const works = projects({ ...site, siteUrl }).map((work) => ({ ...work, creator: { '@id': person['@id'] } }));
      graph.push(...works);
      if (page === 'projets') {
        webpage.mainEntity = {
          '@type': 'ItemList',
          name: 'Projets de ' + site.fullName,
          itemListElement: works.map((work, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': work['@id'] } })),
        };
      }
    }
    if (page !== 'index') {
      webpage.breadcrumb = { '@id': `${url}#breadcrumb` };
      graph.push({
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: PAGE_NAMES.index, item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: PAGE_NAMES[page] ?? title, item: url },
        ],
      });
    }
    // « < » échappé : le JSON ne peut pas fermer la balise <script> par accident
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');
  }

  function headTags(page, html) {
    const title = decodeHtml(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1].trim() ?? site.fullName);
    const description = decodeHtml(
      html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1].replace(/\s+/g, ' ').trim() ?? '',
    );
    const image = absolute(site.ogImage);
    const tags = [];
    const meta = (attr, key, value) => tags.push(`<meta ${attr}="${key}" content="${escapeAttr(value)}" />`);

    if (page === NOT_FOUND) {
      meta('name', 'robots', 'noindex, follow');
    } else {
      tags.push(`<link rel="canonical" href="${pageUrl(page)}" />`);
      meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
    }
    if (site.googleSiteVerification) meta('name', 'google-site-verification', site.googleSiteVerification);

    meta('property', 'og:type', page === 'index' ? 'profile' : 'website');
    meta('property', 'og:site_name', `${site.fullName} — Portfolio`);
    meta('property', 'og:locale', 'fr_FR');
    meta('property', 'og:title', title);
    if (description) meta('property', 'og:description', description);
    if (page !== NOT_FOUND) meta('property', 'og:url', pageUrl(page));
    meta('property', 'og:image', image);
    meta('property', 'og:image:type', 'image/jpeg');
    meta('property', 'og:image:width', '1200');
    meta('property', 'og:image:height', '630');
    meta('property', 'og:image:alt', `${site.fullName} — ${site.role}`);
    if (page === 'index') {
      meta('property', 'profile:first_name', site.firstName);
      meta('property', 'profile:last_name', site.lastName);
    }
    meta('name', 'twitter:card', 'summary_large_image');
    meta('name', 'twitter:title', title);
    if (description) meta('name', 'twitter:description', description);
    meta('name', 'twitter:image', image);
    meta('name', 'twitter:image:alt', `${site.fullName} — ${site.role}`);

    if (page !== NOT_FOUND) {
      tags.push(`<script type="application/ld+json">\n${structuredData(page, title, description)}\n</script>`);
    }
    return tags.join('\n    ');
  }

  function sitemap() {
    const entries = indexable()
      .sort((a, b) => (a === 'index' ? -1 : b === 'index' ? 1 : 0))
      .map((page) => {
        const image =
          page === 'index'
            ? `
    <image:image>
      <image:loc>${absolute(site.photo)}</image:loc>
    </image:image>`
            : '';
        return `  <url>
    <loc>${pageUrl(page)}</loc>
    <lastmod>${lastModified(page).toISOString()}</lastmod>${image}
  </url>`;
      });
    return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Portfolio de ${site.fullName}
     Mis en ligne le ${site.launchDate} — dernière mise à jour le ${day(siteModified())}
     Fichier généré au build par seo.plugin.js : ne pas modifier à la main. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;
  }

  const robots = () => `# Portfolio de ${site.fullName} — tous les robots sont les bienvenus
User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${siteUrl}/sitemap.xml
`;

  const files = {
    'sitemap.xml': { type: 'application/xml; charset=utf-8', body: sitemap },
    'robots.txt': { type: 'text/plain; charset=utf-8', body: robots },
  };

  return {
    name: 'seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const page = basename(ctx.filename ?? ctx.path, '.html');
        return html.replace(/(\s*)<\/head>/i, (_, space) => `\n    ${headTags(page, html)}${space}</head>`);
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[req.url?.replace(/^\//, '').split('?')[0]];
        if (!file) return next();
        res.setHeader('content-type', file.type);
        res.end(file.body());
      });
    },
    generateBundle() {
      Object.entries(files).forEach(([fileName, file]) => {
        this.emitFile({ type: 'asset', fileName, source: file.body() });
      });
    },
  };
}
