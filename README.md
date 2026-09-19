# Evony Tools

The central hub for the Evony Tools collection — a set of free, browser-based utilities for
*Evony: The King's Return*.

**Live site:** https://warden-cmyk.github.io/evony-tools/

This repository contains the hub site only. Each individual tool is maintained and deployed as its
own GitHub Pages repository, and the hub links out to them.

## Features

- Searchable catalogue of every tool in the collection, filtered by name, description, or category
- Tool metadata (category, status, version) driven entirely by `tools.json`, so adding a tool is a
  one-file change
- Shared design system (`assets/theme.css`) used across every tool for a consistent look
- Responsive dark-theme layout, keyboard-accessible controls, and reduced-motion support
- No login, no tracking, no build step — the page is plain HTML, CSS, and JavaScript

## Tools in the collection

| Tool | Category | Link |
| --- | --- | --- |
| Evony Resource Advisor | Resources | https://warden-cmyk.github.io/evony-resource-advisor/ |
| Evony Prestige Tracker | Growth | https://warden-cmyk.github.io/evony-prestige-tracker/ |
| Evony PvE Boss Predictor | Combat | https://warden-cmyk.github.io/evony-boss-predictor/ |
| Evony Defense Action Planner | Defense | https://warden-cmyk.github.io/evony-defense-planner/ |

## Project structure

```
index.html          Hub page markup
tools.json          Tool catalogue (title, description, url, category, status, icon, version)
js/app.js           Loads tools.json and renders the searchable card grid
css/styles.css      Hub-specific styles; imports the shared theme
assets/theme.css    Shared design system (tokens, base styles, components)
```

## Running locally

The site is fully static, but `tools.json` is loaded with `fetch()`, which browsers block for
`file://` URLs. Serve the directory over HTTP instead:

```bash
# Python 3
python3 -m http.server 8000

# or, with Node.js installed
npx serve .
```

Then open <http://localhost:8000>.

## Adding or updating a tool

Edit `tools.json` — no code changes are needed. Each entry accepts:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Display name |
| `description` | no | One or two sentences shown on the card |
| `url` | no | Launch target; omit it and the card shows "Not yet available" |
| `category` | no | Shown as a label and included in search |
| `status` | no | `Live`, `Beta`, `Coming Soon`, or `Retired` — colour-coded |
| `icon` | no | A single emoji; defaults to 🔧 |
| `version` | no | Free-form version string |

## Deployment

The repository deploys to GitHub Pages straight from its root — there is no build step. The included
workflow at `.github/workflows/pages.yml` publishes the repository contents on every push to the
default branch.

To enable it, go to **Settings → Pages** and set the source to **GitHub Actions**. The site then
publishes to https://warden-cmyk.github.io/evony-tools/.

Deploying from a branch (**Settings → Pages → Deploy from a branch**, root folder) also works if you
prefer not to use Actions; the `.nojekyll` file keeps Pages from running the content through Jekyll
in either case.

## Technology

Plain HTML5, CSS custom properties, and vanilla JavaScript (ES5-compatible syntax, `fetch`), with
Cinzel, Inter, and IBM Plex Mono loaded from Google Fonts. No frameworks, bundlers, or runtime
dependencies.

## Contributing

Issues and pull requests are welcome. For a new tool, open an issue with the tool's name, purpose,
and public URL. Keep contributions consistent with the existing design system rather than
introducing new colours, fonts, or component patterns.

## License

Released under [CC0 1.0 Universal](LICENSE) — dedicated to the public domain.

## Disclaimer

Evony Tools is an unofficial, fan-made project. It is not affiliated with, endorsed by, or sponsored
by the publishers of *Evony: The King's Return*. All game names and trademarks belong to their
respective owners.
