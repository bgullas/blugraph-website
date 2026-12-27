# BluGraph website

Static site for www.blugraph.com, built with Astro. 43 pages.

    npm install
    npm run dev      # preview at http://localhost:4321
    npm run build    # writes the finished site to dist/

Upload the contents of `dist/` to any static host.

## Where to change things

- `src/data/site.js`: phone, email, offices, WhatsApp and support numbers, form service address
- `src/data/solutions.js`: the 20 solutions
- `src/data/areas.js`: the six application areas
- `src/data/products.js`: product pages
- `src/data/figures.json` and `public/img/solutions/`: pictures and charts for each solution
- `src/styles/global.css`: colours and layout

The quote form opens the visitor's email app until `formEndpoint` in `site.js` is set.
