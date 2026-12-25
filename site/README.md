# Trackdown website (React + Vite)

- `npm install`, then `npm run dev` for a local preview
- `npm run build` writes the finished site to `dist` (every page as HTML, plus the sitemap)
- `src/data/site.js`: contact details, prices, solutions, analytics ID
- `src/data/featuredPages.js`: text of the Smart Waste and Smart School Bus pages
- `src/data/blogPosts.js`: articles
- `public/api/lead.php`: saves enquiries and sends the email (needs PHP 7.4+, so it does not work in `npm run dev`; the form then offers WhatsApp)
- `JANUARY-LAUNCH-PLAN.md`: launch steps and what is still to be confirmed
