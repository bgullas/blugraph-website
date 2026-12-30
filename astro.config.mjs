import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// SITE_BASE is set only for a preview under a sub-path, such as GitHub Pages
// (/blugraph-website). The live site on www.blugraph.com builds without it.
const base = (process.env.SITE_BASE || '').replace(/\/$/, '');

// Pages are written with links from the site root ("/solutions/"). For a
// sub-path preview, this adds the sub-path to every such link after the build.
const prefixLinks = {
  name: 'prefix-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!base) return;
      const root = fileURLToPath(dir);
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) await walk(p);
          else if (/\.(html|css)$/.test(e.name)) {
            let s = await readFile(p, 'utf8');
            const skip = `(?!/|${base.slice(1)}/)`;
            s = s.replace(new RegExp(`((?:href|src|action)=")/${skip}`, 'g'), `$1${base}/`);
            s = s.replace(new RegExp(`(url\\(['"]?)/${skip}`, 'g'), `$1${base}/`);
            await writeFile(p, s);
          }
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
  integrations: [sitemap(), prefixLinks],
});
