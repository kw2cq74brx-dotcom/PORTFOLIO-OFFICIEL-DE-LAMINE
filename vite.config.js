import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import site from './site.config.js';
import veille from './api/veille.js';
import seo from './seo.plugin.js';

const root = fileURLToPath(new URL('.', import.meta.url));

// Chaque fichier .html à la racine devient une page du site
const pages = readdirSync(root).filter((file) => file.endsWith('.html'));

// Mini-moteur de gabarits :
//   <include src="partials/header.html"></include> → contenu du fichier
//   <include src="…" demote></include>             → idem, ses <h1> deviennent des <h2>
//   {{ email }}                                    → valeur de site.config.js
function htmlTemplate(data) {
  const include = (html, depth = 0) =>
    html.replace(/<include src="([^"]+)"(\s+demote)?\s*><\/include>/g, (_, src, demote) => {
      if (depth > 5) throw new Error(`Inclusion trop profonde : ${src}`);
      const content = include(readFileSync(resolve(root, src), 'utf-8'), depth + 1);
      return demote ? content.replace(/<(\/?)h1\b/g, '<$1h2') : content;
    });

  const fill = (html) =>
    html.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => {
      if (!(key in data)) throw new Error(`site.config.js : la clé « ${key} » n'existe pas`);
      return data[key];
    });

  return {
    name: 'html-template',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => fill(include(html)),
    },
    handleHotUpdate({ file, server }) {
      if (file.includes('/partials/')) server.ws.send({ type: 'full-reload' });
    },
  };
}

// En local, les fonctions serveur de Vercel (dossier api/) n'existent pas : on branche la même
// fonction sur le serveur de Vite pour que la veille se mette à jour aussi pendant le développement
function localApi() {
  const mount = (server) => {
    server.middlewares.use('/api/veille', (req, res) => veille(req, res));
  };
  return { name: 'local-api', configureServer: mount, configurePreviewServer: mount };
}

export default defineConfig({
  base: './',
  plugins: [htmlTemplate(site), seo({ site, root, pages: pages.map((page) => page.replace('.html', '')) }), tailwindcss(), localApi()],
  build: {
    // Cartes de code source : erreurs lisibles dans la console (le code est déjà public sur GitHub)
    sourcemap: true,
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page.replace('.html', ''), resolve(root, page)])),
    },
  },
});
