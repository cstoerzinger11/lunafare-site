# lunafare-site

The public website for **Lunafare**, served at https://lunafare.ai by GitHub Pages.

## What's here

| File | Purpose |
| --- | --- |
| `index.html` | The home page |
| `product/`, `security/`, `resources/`, `free-scan/`, `agent-cost-calculator/` | Company pages; the signup form is on `free-scan/` |
| `site.css`, `site.js` | Styles and behaviour shared by every page |
| `fonts/` | Sora and Inter, with their open font licences |
| `favicon.svg` | Crescent icon on a midnight tile |
| `404.html` | Shown by GitHub Pages for any missing page |
| `robots.txt` | Lets search engines index the site |
| `CNAME` | Tells GitHub Pages the custom domain is `lunafare.ai`. Don't delete or edit it. |
| `.nojekyll` | Serves files as-is, with no Jekyll build |

There's no build step: every file is served exactly as committed. The menu and footer are the same on every page; change them in `site-tools/shell.py` in the agent cost-scan project, then run it on this folder.

## Preview locally

From this folder:

```powershell
py -m http.server 8000
```

Then open http://localhost:8000.

## How to update the site

1. Edit the files: change text in `index.html`, styles in `styles.css`, or add new `.html` pages.
2. Commit and push:

   ```powershell
   git add -A
   git commit -m "Describe your change"
   git push
   ```

3. GitHub Pages rebuilds automatically, and the change is live at https://lunafare.ai in about a minute. You can watch the deploy under the repo's **Actions** tab.

If a change doesn't show up, hard-refresh the browser (Ctrl+F5); GitHub's CDN can cache pages for a few minutes.

## Domain and DNS

DNS is managed at GoDaddy; its nameservers stay at GoDaddy. The records that point the domain at GitHub Pages are:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | cstoerzinger11.github.io |
| TXT | _github-pages-challenge-cstoerzinger11 | (GitHub domain verification code) |

GitHub redirects `www.lunafare.ai` to `lunafare.ai` and enforces HTTPS. Keep the verification TXT record; it stops anyone else claiming the domain on GitHub Pages.
