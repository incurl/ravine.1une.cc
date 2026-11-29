# PO-33 K.O! — project website

Static site for [ravine.1une.cc](https://ravine.1une.cc).
Built with [Eleventy](https://www.11ty.dev/) + [Tailwind CSS](https://tailwindcss.com/),
flashing powered by [ESP Web Tools](https://esphome.github.io/esp-web-tools/).

> **Why Eleventy?** See [ADR-0001](../docs/architecture-decisions.md#adr-0001--use-eleventy-11ty-for-the-static-website).

## Develop

```bash
npm install
npm run dev      # http://localhost:8080, hot reload
```

> **Preview at `http://localhost:8080`, not by opening `_site/index.html`.**
> The site uses root-absolute URLs (`/assets/…`, `/firmware/…`, `/hardware/`),
> so `_site` must be the web root. Opening the built file directly (for
> example through an IDE's built-in file server, which roots at the project
> directory) makes every asset 404 and the browser rejects the HTML fallback
> with `MIME type ('text/html') is not a supported stylesheet MIME type`.
>
> In CLion, run the **Website dev server** configuration (`.run/Website
> Dev.run.xml`) and open <http://localhost:8080>. To preview a plain build
> instead: `npm run build && python3 -m http.server 8000 --directory _site`.

## Build

```bash
npm run build    # outputs _site/
```

`_site/` is what GitHub Pages serves.

## Deploy

Pushed to `main` → GitHub Actions builds and deploys `_site/` to GitHub Pages.

DNS for `ravine.1une.cc`:
```
CNAME  ravine.1une.cc  →  <your-github-username>.github.io
A     ravine.1une.cc  →  185.199.108.153
A     ravine.1une.cc  →  185.199.109.153
A     ravine.1une.cc  →  185.199.110.153
A     ravine.1une.cc  →  185.199.111.153
```

HTTPS via Let's Encrypt is automatic.

## Populating real firmware binaries

The `public/firmware/*.bin` files in this repo are placeholders. See
[`public/firmware/README.md`](./public/firmware/README.md) for the
build + copy steps.

## Design

The visual system is documented in [`DESIGN.md`](./DESIGN.md): colour tokens,
type scale, spacing, radii, elevation, motion budget, and the prohibited-effects
list. Tokens are CSS variables in `src/assets/css/main.css`, exposed to Tailwind
as `canvas`, `surface`, `ink`, `muted`, `line`, and `accent`. The legacy `slate`
and `po33` scales are remapped to warm neutrals and muted clay so older markup
inherits the palette.

Paper (light) is the default; dark mode is an opt-in toggle. There is no
webfont download — the system serif/sans stacks keep the site self-contained.

## Layout

```
website/
├── package.json
├── DESIGN.md                  # visual system: tokens, type, motion, audit
├── .eleventy.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── _data/site.js          # name, URLs, licence
│   ├── _data/nav.js           # ← navigation hierarchy (single source of truth)
│   ├── _data/books.js         # reader book metadata
│   ├── _includes/{base,navbar,footer,reader-base,book-cover}.njk
│   ├── assets/{css,js,img}/
│   ├── index.njk              # /            Home — the PO-33 product
│   ├── hardware.njk           # /hardware/      ┐
│   ├── workflow.njk           # /workflow/      │ secondary pages,
│   ├── docs.njk               # /docs/          │ grouped under Home
│   ├── download.njk           # /download/      │ in the navbar dropdown
│   ├── design.njk             # /design/        ┘
│   └── reader/                # /reader/…      ┘
└── public/                    # passthrough copied to _site/
    ├── CNAME
    ├── favicon.svg
    └── firmware/
        ├── manifest.json
        ├── README.md
        └── *.bin (placeholders)
```

> `/wiki/`, `/memos/`, and `/forum/` are **not built by Eleventy**. They are
> top-level links to a separate project and are listed in `src/_data/nav.js`
> on purpose.

### Navigation

The site has four top-level destinations:

```
Home (the PO-33 product)   Wiki   Memos   Forum
 └─ Hardware · Workflow · Docs · Design · Reader · Download
```

The Wiki / Memos / Forum links are served outside this repository; only the
Home section is built here. To add, rename, or reorder a link, edit
[`src/_data/nav.js`](./src/_data/nav.js). The navbar (desktop dropdown +
mobile menu), the home-page product grid, and the footer all render from that
one file. The `navActive` filter in `.eleventy.js` highlights the section a
page belongs to.