# Encrypt It

Landing page for [Encrypt It](https://encryptit.com.au), a cybersecurity business offering advice, auditing and implementation to businesses.

One page, built with [Jekyll](https://jekyllrb.com) and published with GitHub Pages. No frameworks, themes or plugins: the site is plain HTML, one stylesheet and one small script.

## Run it locally

You need Ruby and [Bundler](https://bundler.io). GitHub Pages builds with Ruby 3.3 and Jekyll 3.10, and the Gemfile is pinned to match.

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Edit the site

| File | What it holds |
| --- | --- |
| `index.html` | All the page copy and the inquiry form |
| `_config.yml` | Site name, domain, contact email and form settings |
| `_layouts/default.html` | Page shell: `<head>`, header and footer |
| `assets/css/style.css` | All the styling |
| `assets/js/contact.js` | What the inquiry form does when submitted |

## The inquiry form

The site is static, so the form needs somewhere to send inquiries. Set `form_endpoint` in `_config.yml`:

- **Leave it empty (default):** submitting opens the visitor's email app with the inquiry filled in, addressed to `email`. No third-party service or signup, but it relies on the visitor having an email app set up, so the page also shows the email address and offers to copy the message.
- **Paste a form endpoint**, for example a Formspree URL (`https://formspree.io/f/…`): the form is posted there and inquiries arrive in your inbox. Any service that accepts a plain form POST works.

Either way, set `email` in `_config.yml` to the address inquiries should go to.

## Publishing

Push to `main`. GitHub Pages rebuilds the site and publishes it at https://encryptit.com.au.

## Keeping the figures current

The figures in the “Why now” section come from the Australian Signals Directorate’s [Annual Cyber Threat Report 2025–26](https://www.cyber.gov.au/publication/annual-cyber-threat-report-2025-26), released around October each year, and from the OAIC’s [announcement of the Australian Clinical Labs penalty](https://www.oaic.gov.au/news/media-centre/australian-clinical-labs-ordered-to-pay-penalties-in-relation-to-medlab-pathology-data-breach-in-first-for-privacy-act) in October 2025. Update the figures and source links as newer reports and cases appear.
