# Trackdown website (React + Vite)

- `npm install`, then `npm run dev` for a local preview
- `npm run build` writes the finished site to `dist` (every page as HTML, plus the sitemap)
- `src/data/site.js`: contact details, prices, solutions, analytics ID
- `src/data/featuredPages.js`: text of the Smart Waste and Smart School Bus pages
- `src/data/solutionPages.js`: text of the other five solution pages
- `src/data/blogPosts.js`: articles
- `src/index.css`: brand colours, type and buttons, from the brand guide (Night Road #14222E, Signal #FF5022, Daylight #F2F5F7, Anek Latin and Anek Devanagari)
- `src/components/Logo.jsx`, `Icon.jsx`, `Status.jsx`, `Scene.jsx`: logo, icon set, vehicle status marks, and photos with the locate ring

Brand rules to keep: one orange action per layout, navy text on orange, status colours only for vehicle status and always with their shape, one ring per picture and never over a face or number plate, sentence case, no emoji.

- `public/api/lead.php`: saves enquiries and sends the email (needs PHP 7.4+, so it does not work in `npm run dev`; the form then offers WhatsApp)
- `JANUARY-LAUNCH-PLAN.md`: launch steps and what is still to be confirmed
