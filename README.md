# Portfolio Repo

This repo contains my portfolio, served by GitHub Pages at
**https://blankinpajamas.github.io/**.

It is plain HTML, CSS and JavaScript. All content lives in one Markdown file,
`src/information.md`. A small build script (plain Node.js, no dependencies) turns it into
`index.html`, which is what GitHub Pages serves.

## Project structure

```
src/information.md    content: the only file you edit to change what the site says
src/build.js          parser + renderer: reads information.md, writes index.html
src/template.html     page skeleton with {{placeholders}}
assets/css/style.css  all styling (colours, layout, animations, light/dark mode)
assets/js/main.js     section switching, project filters, click-to-copy email
img/                  pictures
index.html            GENERATED — do not edit by hand
.nojekyll             tells GitHub Pages to serve files as they are
```

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (for the build only; nothing to install with npm)
- Python 3 (optional, only for previewing locally)

## How to run

1. **Edit the content** in `src/information.md`.

2. **Build the page** from the repo root:

   ```bash
   node src/build.js
   ```

   This rewrites `index.html`. The build:
   - stops with an error if a title in `## Titles` has no matching `## <Title>` section
   - prints warnings for things that will not show up (e.g. an empty `LinkedIn:` or a project without `Repo:`)

3. **Preview locally**:

   ```bash
   python3 -m http.server 8000
   ```

   Then open http://localhost:8000. Opening `index.html` directly from the file system also works.

4. **Publish**: commit `src/` together with the regenerated `index.html`, and push to `main`.
   GitHub Pages updates the site within a minute or two.

   ```bash
   git add src index.html assets
   git commit -m "Update portfolio content"
   git push
   ```

## Writing `src/information.md`

The file has two layers: **sections** (`##`) and **entries** (`###`) inside them.

```md
# Profile
- Name: Ishmam Ahmed
- Email: me@example.com

## Titles
- About me
- Projects

## Projects            ← layer 1: a section; the name must match a title
### SentinelGo         ← layer 2: one entry
- Category: Security   ← a field: "- Key: value"
- Highlights:          ← an empty field followed by indented bullets becomes a list
  - first point
  - second point
```

Rules:

- `## Titles` sets the navbar items **and their order**. Every title needs its own `## <Title>` section.
- Fields left empty (e.g. `- DOI:`) are skipped on the page.
- `<!-- ... -->` comments are ignored. Wrap an entry in a comment to hide it without deleting it.
- Values support `[text](url)`, `**bold**`, `*italic*` and `` `code` ``.
- In long text fields (Paragraph, Summary, Abstract, Work), `<br>` starts a new paragraph.
- `Home:` in the Profile lists the sections shown on the default view (e.g. `About me, Research`).
  On wide screens they appear side by side. Clicking any navbar item shows only that section;
  clicking your name at the top returns to the side-by-side view.
- About me is shown by default. On desktop the left column stays fixed and the right side shows one
  section at a time; on small screens every section is shown one after another.

### Fields per section

| Section | Fields |
|---|---|
| `# Profile` | Name, Handle, Headline, Tagline, Picture, Picture alt, Email, ORCID, Google Scholar, LinkedIn, GitHub, Site URL, Home |
| About me | (no `###` entries) Summary, Sub-summary, Interests (list), Paragraph |
| Research | DOI, Author status, Status, Abstract, Page (link to a page in `research/`), Highlights (list) |
| Experience | Date, Role, Location, Work, Highlights (list) |
| Projects — `Type: Project` | Repo, Category, Summary, Tech (comma-separated), Media (image/video paths), Highlights (list) |
| Projects — `Type: Open-source` | Repo, PR, Status, Summary, Tech, Highlights (list) |
| Education | Date, Degree, Results |
| Tech-stack | Items (comma-separated) — each `###` is a group, e.g. `### Languages` |
| Achievements | Award, Year, Summary |

Notes:

- Each project **Category** becomes a filter button above the project list.
- A project's **Repo** shows as a GitHub button; an Open-source entry with **Repo** + **PR** also gets a pull-request button.
- A paper's **DOI** shows as a large DOI button.

### Adding a new section

1. Add its name to `## Titles`.
2. Add `## <Name>` with `###` entries and `- Key: value` fields.
3. Run `node src/build.js`. Sections without a custom layout show their fields as a simple list;
   to give one its own layout, add a renderer for it in `src/build.js` (see the `renderers` object).

## Changing the look

- Colours, fonts and spacing: the variables at the top of `assets/css/style.css`
  (`--accent`, `--bg`, `--baseline`, …). Dark-mode colours are in the `prefers-color-scheme: dark` block.
- Page structure (order of the left column, meta tags): `src/template.html`, then rebuild.
