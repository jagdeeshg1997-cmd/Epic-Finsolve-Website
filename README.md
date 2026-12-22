# Epic Finsolve website

The single-page website for Epic Finsolve, a corporate DSA in Hosur. Everything is in `index.html`: the styles, script and images are all inside that one file.

## Files
- `index.html` is the website.
- `.htaccess` forces HTTPS, compresses pages, sets security headers and blocks `docs/` from the public site.
- `robots.txt` and `sitemap.xml` are for search engines. Both assume https://epicfinolve.com/.
- `docs/CHANGES.md` lists every change made to the site.
- `docs/google-apps-script.gs` is optional. It saves enquiries to Google Sheets and serves the status tracker.

## Editing
Business details, partner logos, eligibility rates and document lists are all in the `CONFIG` block near the top of the script in `index.html`. Search for `var CONFIG`.

## Deploying on Hostinger
The site lives in `domains/epicfinolve.com/public_html` on Hostinger. The CRM lives in the `crm/` folder inside it, which serves crm.epicfinolve.com. That folder is not part of this repository and is listed in `.gitignore`.

To deploy, push to `main`, then run Hostinger's Git **pull** deploy for epicfinolve.com: hPanel → Websites → Manage → Advanced → GIT → Deploy, or ask Claude. A pull only updates the files this repository tracks and leaves `crm/` alone.

GitHub auto-deploy is switched off until Hostinger confirms it won't clear the `crm/` folder.
