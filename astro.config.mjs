import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// SITE_BASE is set only for a preview under a sub-path, such as GitHub Pages
// (/blugraph-website). The live site on www.blugraph.com builds without it.
const base = (process.env.SITE_BASE || '').replace(/\/$/, '');

// Pages are written with links from the site root ("/solutions/"). After the
// build, this makes every such link relative to its own page, so the site works
// at any address and also when a file is opened straight from a folder.
// 404.html keeps root links, because a server can show it at any depth.
const relativeLinks = {
  name: 'relative-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      const attr = /((?:href|src|action)=")(\/(?!\/)[^"]*)/g;
      const cssUrl = /(url\(['"]?)(\/(?!\/)[^'")]*)/g;
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) { await walk(p); continue; }
          if (!/\.(html|css)$/.test(e.name)) continue;
          const up = relative(d, root).split(sep).filter(Boolean).map(() => '../').join('') || './';
          const fix = (_, start, link) => {
            const path = base && link.startsWith(`${base}/`) ? link.slice(base.length) : link;
            return start + (p === join(root, '404.html') ? base + path : up + path.slice(1));
          };
          const s = await readFile(p, 'utf8');
          await writeFile(p, s.replace(attr, fix).replace(cssUrl, fix));
        }
      };
      await walk(root);
    },
  },
};

export default defineConfig({
  site: 'https://www.blugraph.com',
  base: base || '/',
  trailingSlash: 'always',
  // Plain, readable output: assets in /assets/ and HTML left unsquashed.
  compressHTML: false,
  build: { assets: 'assets' },
  integrations: [sitemap(), relativeLinks],
});
