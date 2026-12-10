# Tower Petrol Website

Multilingual static website for Tower Petrol General Trading Ltd.

## Languages

- Arabic (default, RTL)
- Kurdish Sorani (RTL)
- English (LTR)

## Technology

- HTML, CSS and vanilla JavaScript
- Static JSON content files
- Pages CMS hosted editor (Free plan)
- GitHub repository as the content source
- No website database or custom login backend

## Content and media

The Pages CMS configuration is `.pages.yml`. It exposes only:

- `content/site.json`: contact details, WhatsApp messages, SEO fields and translated website text
- `content/services.json`: service cards with shared images and Arabic/Kurdish/English fields
- `content/gallery.json`: gallery photos with shared images and Arabic/Kurdish/English captions
- `assets/cms-media/`: images that the company editor may upload, replace, rename or delete

The original website design, HTML, CSS, JavaScript, logo, hero video, CNAME and deployment files are not exposed in the CMS.

## Preview locally

The site loads JSON using `fetch()`. Do not open `index.html` directly with `file://`.

Run a local web server from the project root:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Pages CMS setup

Read `docs/pages-cms-setup.md` before connecting the repository. The hosted dashboard is at <https://app.pagescms.org/>; it is not a `/admin` page on the company domain.

## Publishing

Pages CMS commits content changes to GitHub; it does not deploy the website. If GitHub Pages publishes from `main`, a save to `main` becomes live after the GitHub Pages deployment finishes.

Confirm the actual publishing source in repository Settings → Pages before inviting the company editor.
