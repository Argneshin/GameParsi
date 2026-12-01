# Fonts / فونت‌ها

`src/templates/layout.js` preloads two variable font files from this folder:

| File | Family | Usage |
|------|--------|-------|
| `Vazirmatn-variable.woff2` | Vazirmatn | Persian (RTL) UI |
| `Inter-variable.woff2` | Inter | English (LTR) UI |

**Neither binary is committed to this repository** — they are large binary
assets that must be downloaded once before deploying. Until they are added,
the UI falls back to `Tahoma`, `Arial`, `system-ui` (see `--font` in
`src/templates/layout.js`).

## Download / دانلود

- **Vazirmatn** — <https://github.com/rastikerdar/vazirmatn/releases>
  → download the latest release, unzip, take `Vazirmatn[wght].woff2` (or
  `Vazirmatn-Variable.woff2`) and save it here as `Vazirmatn-variable.woff2`.

- **Inter** — <https://github.com/rsms/inter/releases>
  → download the latest release, unzip, take `InterVariable.woff2` and save it
  here as `Inter-variable.woff2`.

Both are licensed under the SIL Open Font License 1.1 (OFL).

## Install / نصب

```bash
# from the repository root
curl -L -o public/fonts/Vazirmatn-variable.woff2 <url-of-Vazirmatn-variable-woff2>
curl -L -o public/fonts/Inter-variable.woff2    <url-of-InterVariable-woff2>

ls -l public/fonts/*.woff2   # expect two non-empty files
```

Then `npm run deploy`. `wrangler.toml` serves `public/` as static assets, so no
extra configuration is needed.

> Deploy checklist item: **both `.woff2` files must exist here before deploying**
> otherwise the preload links 404 and the UI uses the fallback font stack.
