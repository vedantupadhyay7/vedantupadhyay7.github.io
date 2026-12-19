# Vedant Upadhyay: personal academic website

A fast, static website (plain HTML, CSS and JavaScript, no build step).
Open `index.html` in any browser to preview it.

## What's inside

```
index.html            the whole page (all text lives here)
css/style.css         design: colours, layout, floating cube animations, dark mode
js/main.js            theme toggle, 3D cube tiles, floating tiles, publication filter, photo viewer
assets/img/           Vedant's photo, co-author photos, IEP 2026 photos, favicon
assets/cv/            Vedant_Upadhyay_CV.pdf (the "Download CV" button)
.nojekyll             tells GitHub Pages to serve files as they are
```

Sections: hero with 3D chip cube and photo, About, Research highlights + key results,
Publication of the Year 2026, Publications (filter + search), Research profiles,
IEP 2026 (featured, with photo gallery), Experience (GIAN 2025, lab website, projects, reviewer service),
Skills, Education, Awards, Mentors & co-authors, Contact.

## Publish free on GitHub Pages

1. Create a GitHub account (if needed) and a new **public** repository.
   - For the address `https://<username>.github.io/`, name the repository exactly `<username>.github.io`.
   - Any other name gives `https://<username>.github.io/<repository-name>/`.
2. In the repository click **Add file → Upload files**, and drag in **everything inside this folder**
   (`index.html`, `css`, `js`, `assets`, `.nojekyll`, `README.md`). `index.html` must be at the top level,
   not inside another folder. Click **Commit changes**.
   - Tip: `.nojekyll` is a hidden file. If your computer hides it, it's fine to skip it.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**,
   branch **main**, folder **/ (root)**, then **Save**.
4. Wait 1–2 minutes and open the link GitHub shows at the top of the Pages settings.

To update the site later, upload the changed files again (same names) and commit.

## Common edits

- **Text**: open `index.html` in any text editor and change the words; every section is labelled with a comment like `<!-- ========== PUBLICATIONS ========== -->`.
- **Add a paper**: copy one `<li class="pub ...">…</li>` block in the Publications list and edit it.
  The `data-tags` attribute controls the filter buttons (`first`, `neuro`, `mem`, `ieee`, `elsevier`, `springer`, `review`).
  Update the counts in the filter buttons and hero stats if needed.
- **Citation counts** ("Cited by N") are from OpenAlex, December 2026. Update them by hand now and then, or delete the `b-cite` badges.
- **CV**: replace `assets/cv/Vedant_Upadhyay_CV.pdf` with a new file of the same name.
- **Photo**: replace `assets/img/vedant.jpg` (portrait, about 4:5).
- **Colours**: change `--blue` and friends at the top of `css/style.css` (light and dark theme blocks).
- **Animation strength**: each floating element has `--amp` (how high it bobs) and `--dur` (how slow) in `index.html`;
  background tiles are listed in `js/main.js` under "Floating tiles". Visitors with "reduce motion" turned on in their OS get a still page.
