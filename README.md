# Emiliano Flores — Portfolio

A static professional portfolio for Emiliano Flores, built with HTML, CSS and vanilla JavaScript. It is designed for GitHub Pages at `https://emilianoflr.github.io/`.

## Structure

```text
.
├── index.html
├── css/style.css
├── js/main.js
├── assets/
│   ├── banner.jpg
│   ├── favicon.svg
│   ├── profile.jpg
│   └── projects/README.md
├── .gitignore
├── .nojekyll
└── README.md
```

The portrait is the user-provided `imagen_perfil2.jpg`. The banner is the user-provided `image_41b26a05.jpg` and is used for Open Graph previews. There is no CV yet.

## Local preview

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. A local server is recommended so the CV availability check behaves like it will on GitHub Pages. The site has no build step or runtime dependencies.

## Add contact details and CV

- In `js/main.js`, set `CONTACT_EMAIL` to a verified email address. The email button appears automatically.
- In `js/main.js`, set `LINKEDIN_URL` to the verified LinkedIn profile URL. The LinkedIn button appears automatically.
- Add the real CV as `assets/Emiliano_Flores_CV.pdf`. The download button appears automatically when the server returns a PDF for that path. No placeholder PDF is included.
- To change the portrait, replace `assets/profile.jpg` with a verified photo and update its alternative text in `index.html` if needed.
- Add verified project images to `assets/projects/` and corresponding real project cards in `index.html` when ready.

## Publish with GitHub Pages

1. Create or open the repository named exactly `emilianoflr.github.io` under the `emilianoflr` account.
2. Put these files at the repository root. Do not nest them inside another directory.
3. After reviewing the site, commit and push to the publishing branch.
4. In repository **Settings → Pages**, choose **Deploy from a branch**, select the publishing branch (for example `main`) and **/(root)**, then save.
5. Visit `https://emilianoflr.github.io/` once Pages finishes publishing.

All local asset paths are relative, and `.nojekyll` lets GitHub Pages serve the static files directly.
