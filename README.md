# M. Carmen Parafita Couto — personal academic website

A complete, static, mobile-friendly academic website prepared for **GitHub Pages**. No paid hosting, website builder, analytics or build step is required.

## Files

- `index.html` — all page content (biography, projects, publications, talks, contact).
- `styles.css` — colours, typography, layout and mobile styles.
- `script.js` — mobile navigation and publication filtering/search.
- `assets/favicon.svg` — monogram icon.

## Publish for free on GitHub Pages

1. Create a GitHub account at <https://github.com/signup> if you have not already done so.
2. In GitHub, create a **public** repository named exactly `YOUR-USERNAME.github.io`, replacing `YOUR-USERNAME` with your GitHub username.
3. Choose **Add file → Upload files** and upload **index.html**, **styles.css**, **script.js**, and the **assets** folder (preserve the `assets/favicon.svg` path). Commit the files to the `main` branch. If uploading a folder is awkward, use **Add file → Create new file** named `assets/favicon.svg` and paste in the SVG text.
4. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
5. The site should appear at `https://YOUR-USERNAME.github.io/` once GitHub has deployed it. It may take a little time to propagate.

**Alternative:** Upload the files to any repository, such as `academic-website`, and configure Pages for it. The resulting URL will be `https://YOUR-USERNAME.github.io/academic-website/`.

GitHub's documentation: <https://docs.github.com/en/pages/quickstart>.

## Important before publication

- Review the biography, projects and publication entries for the academic wording you prefer. This is a polished **first draft**, not an official CV.
- The 2026 articles and edited book were cross-checked against public publisher pages and the USC/BabelBrain pages where available; the publication section is deliberately called **Selected recent work**, not a comprehensive bibliography.
- Confirm which talks you want to feature. The talks section lists a small, selected subset.
- The site uses an original abstract illustration, **not an external photo**. If you want a professional portrait, we can incorporate a photo you own or have permission to publish.
- No analytics, cookies or external font services have been added. External links lead to official research profiles, publications and institutions.
- Your email address is public on the site; it is the public USC research contact address.

## Edit it later

To edit the text: open `index.html` on GitHub, click the pencil icon, make edits, and **Commit changes**. GitHub Pages will republish automatically.

For colours, change the CSS variables at the top of `styles.css`.

To add a publication, copy one `<article class="pub-item" ...>` block in `index.html` and change `data-year`, the title, citation, `data-search`, and DOI/link.

## Preview on your computer

You can open `index.html` directly in a modern browser, without installing anything. For an exact local-server preview, run `python -m http.server 8000` in the folder and visit `http://localhost:8000`.
