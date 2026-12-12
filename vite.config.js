import { defineConfig } from 'vite';
import { profile as p } from './src/js/profile.js';
const person = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: p.name,
  url: p.site,
  sameAs: [p.linkedin, p.github],
  alumniOf: p.school,
  homeLocation: { '@type': 'Place', name: p.location },
});
export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'portfolio-metadata',
      transformIndexHtml: {
        order: 'pre',
        handler: (html) =>
          html.replace(/{{(\w+)}}/g, (_, key) =>
            key === 'person'
              ? person
              : key === 'focus'
                ? p.focus
                    .replaceAll('AI AUTOMATION', 'AI&nbsp;AUTOMATION')
                    .replaceAll('CLIENT GROWTH', 'CLIENT&nbsp;GROWTH')
                : p[key].replaceAll('&', '&amp;').replaceAll('"', '&quot;'),
          ),
      },
      generateBundle() {
        for (const [fileName, source] of Object.entries({
          'robots.txt': 'User-agent: *\nAllow: /\nSitemap: ' + p.site + 'sitemap.xml\n',
          'sitemap.xml':
            '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
            p.site +
            '</loc></url></urlset>',
          '.nojekyll': '',
        }))
          this.emitFile({ type: 'asset', fileName, source });
      },
    },
  ],
});
