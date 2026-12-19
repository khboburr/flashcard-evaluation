# Flashcards (evaluation site)

React + Vite + Tailwind site for the flashcard study, backed by Supabase and hosted on Netlify.

Rebuilt in Dec 2026 (v15) from the v14 build after the original source was lost, so most
names inside the code are short. The pages, data and behaviour match v14 exactly.

## Files
- `src/main.jsx`: evaluator page, results, "My flashcards", follow-up survey, Supabase calls, app shell
- `src/admin/Admin.jsx`: admin pages (notes, cards, results, settings); `ai.jsx`: AI calls and prompts
- `src/data/demo.jsx`: demo mode (runs in the browser when `config.js` is empty)
- `src/lib/studentPrompts.jsx`: prompts for students' own flashcards (same as the server function)
- `src/admin/xlsx-vendor.jsx`: bundled JSZip / file-saver / write-excel-file code, kept as built
- `public/config.js`: Supabase URL and publishable key (empty here, so the site runs in demo mode; never put the secret key in it)
- `supabase/`: SQL files (run in order: setup, student-decks, fix-timeout, v12, v14, v15) and the
  `generate-cards` and `fetch-url` server functions

## Build
    npm install
    npm run build      # the site is in dist/: drag that folder onto Netlify's Deploys page

## Setup
1. Create a Supabase project and run the SQL files in `supabase/` in the order above.
2. Create the admin user in Supabase (Authentication > Users) and add its email to the `admins` table (see the end of `setup.sql`).
3. Put your Project URL and publishable key in `public/config.js`.
4. Deploy the `generate-cards` and `fetch-url` functions; add the AI API keys in the site's Admin > Settings, not in code.

With `public/config.js` left empty, the site runs in demo mode with everything kept in the browser.
