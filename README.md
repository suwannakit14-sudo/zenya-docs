# ZENYA Docs

A bilingual Thai/English static knowledge base built with vanilla HTML, CSS, and JavaScript.

## Features
- Responsive layout for mobile and desktop
- Thai / English article content and interface
- Dark / light theme preferences
- Search across titles, descriptions, tags, and article text
- Categories, reading view, generated table of contents
- Local bookmarks stored in the visitor's browser
- No build step, backend, API key, or framework required

## Deploy
This repository is a static documentation project. Publish the files using a static hosting provider whose terms permit your intended use. Keep `index.html` at the published document root.

## Project structure
- `index.html` — application shell and metadata
- `assets/styles.css` — visual design and responsive layout
- `assets/app.js` — navigation, search, preferences, bookmarks
- `assets/articles.js` — bilingual article data
- `assets/favicon.svg` — site icon

## Notes
Bookmarks and preferences are stored locally in each visitor's browser and do not sync across devices. This project has no server-side accounts, shared comments, or centralized analytics. Review and update technical articles as software changes.
