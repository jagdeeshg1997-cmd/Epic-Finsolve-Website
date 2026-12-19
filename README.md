# Epic Finsolve website

The single-page website for Epic Finsolve, a corporate DSA in Hosur. Everything is in `index.html`: the styles, script and images are all inside that one file.

## Files
- `index.html` is the website.
- `.htaccess` forces HTTPS, compresses pages, sets security headers and blocks `docs/` from the public site.
- `robots.txt` and `sitemap.xml` are for search engines. Both assume https://www.epicfinsolve.com/.
- `docs/CHANGES.md` lists every change made to the site.
- `docs/google-apps-script.gs` is optional. It saves enquiries to Google Sheets and serves the status tracker.

## Editing
Business details, partner logos, eligibility rates and document lists are all in the `CONFIG` block near the top of the script in `index.html`. Search for `var CONFIG`.

## Deploying on Hostinger
Hostinger deploys this repository straight into `public_html`. In hPanel, go to **Websites → Manage → Advanced → GIT**, then:
1. Repository: `https://github.com/jagdeeshg1997-cmd/Epic-Finsolve-Website.git`
2. Branch: `main`
3. Install path: leave empty, so files go into `public_html`. The folder must be empty the first time.
4. If the repository is private, copy the SSH key Hostinger shows into GitHub under **Settings → Deploy keys**. Then use the SSH address instead: `git@github.com:jagdeeshg1997-cmd/Epic-Finsolve-Website.git`.
5. Click **Create**, then **Deploy**.
6. For automatic deploys, turn on **Auto deployment**, copy the webhook URL, and add it in GitHub under **Settings → Webhooks** (content type `application/json`, push event only).

After that, every push to `main` updates the live site.
