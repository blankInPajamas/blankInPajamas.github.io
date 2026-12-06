#!/usr/bin/env node
// Offline build: reads src/information.md + src/template.html, writes index.html.
// Usage:  node src/build.js
// No dependencies — plain Node.js (v18+).

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SRC_MD = path.join(__dirname, "information.md");
const SRC_TEMPLATE = path.join(__dirname, "template.html");
const OUT = path.join(ROOT, "index.html");

/* ------------------------------------------------------------------ */
/* Parser                                                              */
/* ------------------------------------------------------------------ */

// Field keys are normalised: "Author status" -> "author-status"
const slug = (s) =>
  s.toLowerCase().trim().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parse(md) {
  const text = md.replace(/<!--[\s\S]*?-->/g, ""); // drop comments
  const doc = { profile: {}, titles: [], sections: {}, warnings: [] };

  let section = null; // current ## section
  let target = null; // object that receives "- Key: value" fields
  let lastKey = null; // last field written (for indented sub-items)
  let inTitles = false;

  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.replace(/\s+$/, "");
    const lineNo = i + 1;
    if (!line.trim()) return;

    let m;
    if ((m = line.match(/^#\s+(.+)$/))) {
      section = null;
      inTitles = false;
      target = doc.profile;
      lastKey = null;
    } else if ((m = line.match(/^##\s+(.+)$/))) {
      const name = m[1].trim();
      inTitles = slug(name) === "titles";
      lastKey = null;
      if (inTitles) {
        section = target = null;
        return;
      }
      section = { name, id: slug(name), fields: {}, entries: [] };
      doc.sections[section.id] = section;
      target = section.fields;
    } else if ((m = line.match(/^###\s+(.+)$/))) {
      if (!section) return doc.warnings.push(`line ${lineNo}: "### ${m[1]}" is outside a section`);
      const entry = { title: m[1].trim(), fields: {} };
      section.entries.push(entry);
      target = entry.fields;
      lastKey = null;
    } else if ((m = line.match(/^(\s*)[-*]\s+(.*)$/))) {
      const indent = m[1].length;
      const body = m[2].trim();
      if (inTitles) return doc.titles.push(body);
      if (!target) return doc.warnings.push(`line ${lineNo}: bullet outside any block`);

      if (indent >= 2 && lastKey) {
        // sub-item -> list value of the previous field
        const prev = target[lastKey];
        if (Array.isArray(prev)) prev.push(body);
        else target[lastKey] = prev ? [prev, body] : [body];
        return;
      }
      const kv = body.match(/^([^:]+?):\s*(.*)$/);
      if (kv && !/^https?$/i.test(kv[1])) {
        lastKey = slug(kv[1]);
        target[lastKey] = kv[2].trim();
      } else {
        (target.notes = target.notes || []).push(body);
        lastKey = null;
      }
    } else if (target) {
      // free paragraph text
      (target.text = target.text || []).push(line.trim());
    }
  });

  // Validation: every title must have a matching section.
  const missing = doc.titles.filter((t) => !doc.sections[slug(t)]);
  if (missing.length) {
    throw new Error(`These titles have no "## <title>" section: ${missing.join(", ")}`);
  }
  for (const id of Object.keys(doc.sections)) {
    if (!doc.titles.some((t) => slug(t) === id)) {
      doc.warnings.push(`section "${doc.sections[id].name}" is not in ## Titles, so it is not rendered`);
    }
  }
  return doc;
}

/* ------------------------------------------------------------------ */
/* Rendering helpers                                                   */
/* ------------------------------------------------------------------ */

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Inline formatting: [text](url), **bold**, *italic*, `code`
function inline(s) {
  if (!s) return "";
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => link(u.replace(/&amp;/g, "&"), t, true))
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>");
}

// Split a text value into paragraphs: "<br>" and indented list items each start a new paragraph.
const paragraphs = (v) =>
  (Array.isArray(v) ? v : [v])
    .flatMap((x) => String(x || "").split(/\s*<br\s*\/?>\s*/i))
    .map((x) => x.trim())
    .filter(Boolean);
const ptags = (v) => paragraphs(v).map((t) => `<p>${inline(t)}</p>`).join("");

const isExternal = (url) => /^https?:\/\//i.test(url);
function link(url, label, labelIsHtml = false) {
  const ext = isExternal(url) ? ' target="_blank" rel="noopener"' : "";
  return `<a href="${esc(url)}"${ext}>${labelIsHtml ? label : esc(label)}</a>`;
}
const prettyUrl = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const has = (v) => (Array.isArray(v) ? v.length > 0 : v !== undefined && String(v).trim() !== "");
const list = (v) => (Array.isArray(v) ? v : has(v) ? String(v).split(/\s*,\s*/) : []);
const text = (v) => (Array.isArray(v) ? v.join(" ") : v || "");

function bullets(items, cls = "bullets") {
  if (!has(items)) return "";
  const arr = Array.isArray(items) ? items : [items];
  return `<ul class="${cls}">${arr.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
}
// Collapsible highlights block, styled like a small device readout.
function details(items, label = "Details") {
  if (!has(items)) return "";
  const arr = Array.isArray(items) ? items : [items];
  return `<details class="hl"><summary><span class="hl-label">${esc(label)}</span><span class="hl-count">${arr.length}</span></summary><ul class="hl-list">${arr
    .map((x) => `<li>${inline(x)}</li>`)
    .join("")}</ul></details>`;
}
function tags(v) {
  const arr = list(v);
  if (!arr.length) return "";
  return `<p class="tags">${arr.map((t) => `<span>${inline(t)}</span>`).join("")}</p>`;
}
// One entry row: muted fixed-width meta column + content.
function row(meta, content, i, attrs = "") {
  return `<article class="entry" style="--i:${i}"${attrs}><div class="meta">${meta ? inline(meta) : ""}</div><div class="body">${content}</div></article>`;
}
// Prominent link button (GitHub, DOI, PR, …).
function pill(url, html, cls = "") {
  const ext = isExternal(url) ? ' target="_blank" rel="noopener"' : "";
  return `<a class="pill${cls ? " " + cls : ""}" href="${esc(url)}"${ext}>${html}</a>`;
}
const linksRow = (items) => (items.filter(Boolean).length ? `<p class="links">${items.filter(Boolean).join("")}</p>` : "");
const doiId = (u) => u.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
const empty = () => `<p class="muted">Nothing here yet.</p>`;

/* ------------------------------------------------------------------ */
/* Section renderers (keyed by section id)                             */
/* ------------------------------------------------------------------ */

const renderers = {
  "about-me"(s) {
    const f = s.fields;
    let i = 0;
    const ps = (v, cls = "") =>
      paragraphs(v)
        .map((t) => `<p class="entry${cls ? " " + cls : ""}" style="--i:${i++}">${inline(t)}</p>`)
        .join("");
    let out = ps(f.summary, "lead") + ps(f["sub-summary"]) + ps(f.paragraph) + ps(f.text);
    if (has(f.interests))
      out += `<div class="entry" style="--i:${i}"><h3 class="label">Interests</h3>${bullets(list(f.interests), "arrows")}</div>`;
    return out || empty();
  },

  research(s) {
    if (!s.entries.length) return empty();
    return s.entries
      .map((e, i) => {
        const f = e.fields;
        const title = has(f.page) ? link(f.page, e.title) : esc(e.title);
        const body =
          `<h3>${title}</h3>` +
          (has(f["author-status"]) ? `<p class="muted">${inline(f["author-status"])}</p>` : "") +
          linksRow([
            has(f.doi) && pill(f.doi, `<span class="pill-label">DOI</span><span class="doi-id">${esc(doiId(f.doi))}</span><span aria-hidden="true">↗</span>`, "pill-doi"),
            has(f.page) && pill(f.page, "Read paper →"),
          ]) +
          ptags(f.abstract) +
          details(f.highlights, "Highlights");
        return row(f.status, body, i);
      })
      .join("");
  },

  experience(s) {
    if (!s.entries.length) return empty();
    return s.entries
      .map((e, i) => {
        const f = e.fields;
        const body =
          `<h3>${inline(f.role || e.title)}</h3>` +
          `<p class="muted">${esc(e.title)}${has(f.location) ? ` · ${inline(f.location)}` : ""}</p>` +
          ptags(f.work) +
          details(f.highlights, "Highlights");
        return row(f.date, body, i);
      })
      .join("");
  },

  projects(s, doc) {
    const projects = s.entries.filter((e) => slug(e.fields.type || "project") !== "open-source");
    const oss = s.entries.filter((e) => slug(e.fields.type || "") === "open-source");
    let i = 0;

    // Filter buttons: one per Category (in order of first appearance) + Open source.
    const cats = new Map();
    for (const e of projects) {
      const label = e.fields.category || "Other";
      const id = slug(label);
      cats.set(id, { label, n: (cats.get(id) || { n: 0 }).n + 1 });
    }
    if (oss.length) cats.set("open-source", { label: "Open source", n: oss.length });
    const btn = (id, label, n, on) =>
      `<button type="button" class="filter" data-filter="${id}" aria-pressed="${on}">${esc(label)}<span class="count">${n}</span></button>`;
    const filters =
      cats.size > 1
        ? `<div class="filters" role="group" aria-label="Filter projects by type">${btn("all", "All", s.entries.length, true)}${[...cats]
            .map(([id, c]) => btn(id, c.label, c.n, false))
            .join("")}</div>`
        : "";

    const proj = projects
      .map((e) => {
        const f = e.fields;
        if (!has(f.repo)) doc.warnings.push(`project "${e.title}" has no Repo:, so no GitHub link is shown`);
        const body =
          `<h3>${esc(e.title)}</h3>` +
          ptags(f.summary) +
          media(f.media, e.title) +
          tags(f.tech) +
          linksRow([has(f.repo) && pill(f.repo, `${/github\.com/i.test(f.repo) ? "GitHub" : "Repository"} <span aria-hidden="true">↗</span>`)]) +
          details(f.highlights, "Highlights");
        return row(f.category, body, i++, ` data-cat="${slug(f.category || "Other")}"`);
      })
      .join("");

    const contrib = oss
      .map((e) => {
        const f = e.fields;
        const pr = String(f.pr || "").replace(/^#/, "");
        const prUrl = has(f.repo) && pr ? `${f.repo.replace(/\/$/, "")}/pull/${pr}` : null;
        const body =
          `<h3>${esc(e.title)}${pr ? ` <span class="muted">PR #${esc(pr)}</span>` : ""}</h3>` +
          ptags(f.summary) +
          tags(f.tech) +
          linksRow([
            has(f.repo) && pill(f.repo, `${/github\.com/i.test(f.repo) ? "GitHub" : "Repository"} <span aria-hidden="true">↗</span>`),
            prUrl && pill(prUrl, `Pull request #${esc(pr)} <span aria-hidden="true">↗</span>`),
          ]) +
          details(f.highlights, "Highlights");
        return row(f.status, body, i++, ' data-cat="open-source"');
      })
      .join("");

    let out = filters + (proj || "");
    if (contrib) out += `<h3 class="group" data-cat="open-source">Open-source contributions</h3>${contrib}`;
    return out || empty();
  },

  education(s) {
    if (!s.entries.length) return empty();
    return s.entries
      .map((e, i) => {
        const f = e.fields;
        const body =
          `<h3>${esc(e.title)}</h3>` +
          (has(f.degree) ? `<p>${inline(f.degree)}</p>` : "") +
          (has(f.results) ? `<p class="muted">${inline(text(f.results))}</p>` : "");
        return row(f.date, body, i);
      })
      .join("");
  },

  "tech-stack"(s) {
    if (!s.entries.length) return empty();
    return s.entries.map((e, i) => row(e.title, tags(e.fields.items), i)).join("");
  },

  achievements(s) {
    if (!s.entries.length) return empty();
    return s.entries
      .map((e, i) => {
        const f = e.fields;
        const body =
          `<h3>${has(f.award) ? `${inline(f.award)} <span class="muted">—</span> ` : ""}${esc(e.title)}</h3>` +
          ptags(f.summary);
        return row(f.year, body, i);
      })
      .join("");
  },
};

// Fallback for any section without a dedicated renderer.
function renderGeneric(s) {
  const fieldRows = (fields) =>
    Object.entries(fields)
      .filter(([, v]) => has(v))
      .map(([k, v]) => (Array.isArray(v) ? `<p class="muted">${esc(k)}</p>${bullets(v)}` : `<p><span class="muted">${esc(k)}:</span> ${inline(v)}</p>`))
      .join("");
  let out = fieldRows(s.fields);
  out += s.entries.map((e, i) => row("", `<h3>${esc(e.title)}</h3>${fieldRows(e.fields)}`, i)).join("");
  return out || empty();
}

function media(v, alt) {
  return list(v)
    .map((src) =>
      /\.(mp4|webm)$/i.test(src)
        ? `<video class="media" src="${esc(src)}" muted loop playsinline preload="none" data-lazy></video>`
        : `<img class="media" src="${esc(src)}" alt="${esc(alt)}" loading="lazy">`
    )
    .join("");
}

/* ------------------------------------------------------------------ */
/* Page assembly                                                       */
/* ------------------------------------------------------------------ */

function build() {
  const doc = parse(fs.readFileSync(SRC_MD, "utf8"));
  const p = doc.profile;
  const name = p.name || "Portfolio";
  const ids = doc.titles.map(slug);
  // "Home" (Profile field): sections shown together on the default view, e.g. "About me, Research".
  let home = list(p.home).map(slug).filter((id) => {
    if (ids.includes(id)) return true;
    doc.warnings.push(`Profile "Home:" names "${id}", which is not in ## Titles`);
    return false;
  });
  if (!home.length) home = [ids.includes("about-me") ? "about-me" : ids[0]];
  const defaultId = home[0];

  const nav = doc.titles
    .map((t, i) => {
      const id = slug(t);
      return `<li><a href="#${id}" data-nav="${id}"${id === defaultId ? ' aria-current="true"' : ""}><span class="num">${String(i + 1).padStart(2, "0")}</span>${esc(t)}</a></li>`;
    })
    .join("\n          ");

  const sections = doc.titles
    .map((t) => {
      const s = doc.sections[slug(t)];
      const render = renderers[s.id] || renderGeneric;
      return `<section class="panel${home.includes(s.id) ? " active" : ""}" id="${s.id}" aria-labelledby="${s.id}-title">
        <h2 class="panel-title" id="${s.id}-title">${esc(s.name)}</h2>
        ${render(s, doc)}
      </section>`;
    })
    .join("\n      ");

  // Contact rows, styled like the navbar: muted key + link.
  const lastSeg = (u) => decodeURIComponent(String(u).replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop());
  const crow = (key, url, label, extra = "") =>
    `<li><span class="k">${esc(key)}</span>${link(url, `${label}${isExternal(url) ? " ↗" : ""}`)}${extra}</li>`;
  const linkedinUrl = has(p.linkedin) && (/^https?:/.test(p.linkedin) ? p.linkedin : `https://www.linkedin.com/in/${p.linkedin.replace(/^\/|\/$/g, "")}`);
  const orcidUrl = has(p.orcid) && (/^https?:/.test(p.orcid) ? p.orcid : `https://orcid.org/${p.orcid}`);
  const contacts = [
    has(p.email) &&
      `<li><span class="k">email</span><a href="mailto:${esc(p.email)}" data-copy="${esc(p.email)}">${esc(p.email)}</a><span class="copied" aria-live="polite"></span></li>`,
    has(p.github) && crow("github", p.github, lastSeg(p.github)),
    linkedinUrl && crow("linkedin", linkedinUrl, lastSeg(linkedinUrl)),
    has(p["google-scholar"]) && crow("scholar", p["google-scholar"], "Google Scholar"),
    orcidUrl && crow("orcid", orcidUrl, lastSeg(orcidUrl)),
  ]
    .filter(Boolean)
    .join("\n          ");

  const picture = has(p.picture)
    ? `<img class="picture" src="${esc(p.picture)}" alt="${esc(p["picture-alt"] || name)}">`
    : "";
  if (!has(p.linkedin)) doc.warnings.push('Profile "LinkedIn:" is empty, so no LinkedIn link is shown');

  const description = [p.tagline, doc.sections["about-me"] && text(doc.sections["about-me"].fields.paragraph)]
    .filter(has)
    .join(" ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    alternateName: p.handle || undefined,
    url: p["site-url"] || undefined,
    email: p.email ? `mailto:${p.email}` : undefined,
    jobTitle: p.tagline || undefined,
    sameAs: [p.github, p.linkedin, p["google-scholar"], p.orcid && (/^https?:/.test(p.orcid) ? p.orcid : `https://orcid.org/${p.orcid}`)].filter(has),
  };

  const vars = {
    name: esc(name),
    handle: esc(p.handle || ""),
    headline: inline(p.headline || name),
    tagline: esc(p.tagline || ""),
    "tagline-chars": String((p.tagline || "").length),
    description: esc(description),
    "site-url": esc(p["site-url"] || ""),
    picture,
    nav,
    contacts,
    sections,
    home: home.join(" "),
    "home-class": home.length > 1 ? " home" : "",
    "json-ld": JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
    year: String(new Date().getFullYear()),
  };

  let html = fs.readFileSync(SRC_TEMPLATE, "utf8");
  html = html.replace(/\{\{\s*([a-z-]+)\s*\}\}/g, (all, key) => {
    if (!(key in vars)) throw new Error(`template.html uses unknown placeholder {{${key}}}`);
    return vars[key];
  });

  fs.writeFileSync(OUT, html);
  for (const w of doc.warnings) console.warn(`warning: ${w}`);
  console.log(`Built ${path.relative(process.cwd(), OUT) || OUT} — ${doc.titles.length} sections: ${doc.titles.join(", ")}`);
}

try {
  build();
} catch (err) {
  console.error(`Build failed: ${err.message}`);
  process.exit(1);
}
