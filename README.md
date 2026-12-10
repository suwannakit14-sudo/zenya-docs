# ZENYA Docs

Premium dark documentation / knowledge-base website (Thai + English), built with vanilla HTML, CSS and JavaScript for GitHub Pages.

## Features
- Responsive layout with mobile navigation
- Thai / English interface and article content toggle
- Dark / light theme
- Article categories and full-text title/description/tag search
- Article reading view with generated table of contents
- Copy code snippets
- Local bookmarks (stored in the visitor's browser)
- No build step, framework, backend, or API key required

## Deploy to GitHub Pages
1. Create a public repository named `zenya-docs` on GitHub.
2. Upload **all files and folders** in this project. `index.html` must be at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. The URL will look like `https://YOUR-USERNAME.github.io/zenya-docs/`.

## Add an article
Open `assets/articles.js` and add a new object to `window.DOCS`. Each article has:
- `id`: unique URL-independent identifier
- `category`, `level`, `read`, `title`, `desc`, `updated`, `tags`
- `body.th` and `body.en`: article HTML strings

Use unique IDs and keep both language versions. Supported article content includes paragraphs, `h2`, lists, `pre > code`, and `.callout` blocks.

## Customize
- Colors, typography, and responsive layout: `assets/styles.css`
- UI behavior and navigation: `assets/app.js`
- Article content: `assets/articles.js`
- Site title, description, and social links: `index.html`

## Notes
This is a static site. Search works over the article data included in the repository. Bookmarks and preferences are stored locally in each visitor's browser and are not synced between devices. The GitHub link and contribution link are placeholders; replace them with your repository URL when ready.
