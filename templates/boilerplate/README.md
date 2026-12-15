# Boilerplate

Starter files for a multi-page client site built from CodeStitches.

## Structure

```
boilerplate/
├── index.html  about.html  services.html  service-area.html
├── reviews.html  gallery.html  contact.html
└── assets/
    ├── css/
    │   ├── root.css          shared: variables, base styles, nav + footer CSS
    │   └── pages/            one CSS file per page (home.css, about.css, ...)
    ├── js/
    │   ├── site-config.js    fill this in from the brand survey
    │   └── site.js           applies the config (no need to edit)
    ├── images/
    └── favicons/
```

## New client

1. Copy this folder and rename it to the client's slug.
2. Fill in `assets/js/site-config.js` from their brand survey (name, contact, colors, fonts, services, areas).
3. Paste stitches into each page where the comments say, with their CSS going in `root.css` (nav, footer) or `assets/css/pages/<page>.css`.
4. In the pasted HTML, swap the stitch's sample text for tokens.

## Tokens

Write `{{path.to.value}}` anywhere in text or an attribute and it is filled from `site-config.js`:

| Token | Gives |
| --- | --- |
| `{{business.name}}` | Business name |
| `{{contact.phone}}` | (555) 555-0123 |
| `<a href="{{contact.phoneHref}}">` | tel:+15555550123 |
| `<a href="{{contact.emailHref}}">` | mailto:... |
| `{{contact.city}}`, `{{contact.state}}` | Address parts |
| `{{services.0.name}}`, `{{services.0.description}}` | First service (0, 1, 2, ...) |
| `{{areas.0}}` | First service area |
| `{{social.facebook}}` | Social links |
| `{{year}}` | Current year |

Any token without a value is left as-is and logged in the browser console.

## Colors and fonts

`site-config.js` sets the CodeStitch variables (`--primary`, `--primaryLight`, `--secondary`,
`--secondaryLight`, `--headerColor`, `--bodyTextColor`, `--bodyTextColorWhite`), so pasted
stitches use the brand colors automatically. Fonts load from Google Fonts and are set as
`--headingFont` / `--bodyFont`.

## Contact form

Keep `data-contact-form` on the `<form>`. It posts to `contact.formAction` (e.g. Formspree);
if that's blank, submitting opens an email to `contact.email`. Map iframes with `data-map`
use `contact.mapEmbed` and hide themselves when it's blank.
