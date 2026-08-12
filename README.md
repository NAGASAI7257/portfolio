# Lakkadasu Daneswar Nagasai — Portfolio

A personal portfolio site styled like a VS Code window: a title bar, editor tabs
as navigation, and syntax-highlighted "code" used to present real content.

**Live demo:** _add your GitHub Pages link here once deployed, e.g._
`https://<your-username>.github.io/nagasai-portfolio/`

## Tech stack

Plain HTML, CSS, and JavaScript — no frameworks, no build step. Fonts are
loaded from Google Fonts (JetBrains Mono + Inter).

## Project structure

```
nagasai-portfolio/
├── index.html          # All page content and section markup
├── css/
│   └── style.css        # All styling (design tokens at the top of the file)
├── js/
│   └── script.js         # Typewriter hero effect, scrollspy nav, mobile menu
├── assets/
│   └── Daneswar_Nagasai_Resume.pdf   # Powers the "Download Resume" button
└── README.md
```

## Running it locally

No install needed — it's static HTML/CSS/JS.

1. Open the folder in VS Code.
2. Install the **Live Server** extension (optional, but recommended).
3. Right-click `index.html` → **Open with Live Server**.

Or just double-click `index.html` to open it directly in a browser.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `nagasai-portfolio`).
2. In VS Code's terminal, from inside this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/nagasai-portfolio.git
   git push -u origin main
   ```

3. On GitHub: go to the repo → **Settings** → **Pages** → under **Build and
   deployment**, set **Source** to `Deploy from a branch`, branch `main`,
   folder `/ (root)` → **Save**.
4. Your site will be live in a minute or two at
   `https://<your-username>.github.io/nagasai-portfolio/`.

## Customizing

- **Colors & fonts:** edit the `:root` variables at the top of `css/style.css`.
- **Content:** edit the text directly in `index.html` — each section is
  clearly commented (`<!-- ===== ABOUT ===== -->`, etc.).
- **Projects:** duplicate a `.project-card` block in the Projects section to
  add a new project.
- **Resume file:** replace `assets/Daneswar_Nagasai_Resume.pdf` with an
  updated resume, keeping the same filename (or update the link in
  `index.html`).

## License

Free to use and adapt for your own portfolio.
