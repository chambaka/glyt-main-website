# GoLyt Website User Guide

Combined traveller + partner portal walkthrough for the public GoLyt website (BRD V3).

Covers Book Luggage Transfer (retail + optional excess kg), Individual / Business Partner / Walk-in channels, and the partner portal dashboard at the Business Partner rate (default USD 75.65).

## Deliverables

- `GoLyt-Website-User-Guide.pdf` — branded PDF (primary)
- `golyt-website-user-guide.html` — source HTML used to print the PDF
- `golyt-partner-portal-user-guide.html` — optional partner-only appendix (content also merged into the combined guide)
- `logo.png` — cover logo
- `screenshots/public/` — captured UI screenshots

## Regenerate PDF

```bash
cd docs/user-guide
google-chrome --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=GoLyt-Website-User-Guide.pdf \
  "file://$PWD/golyt-website-user-guide.html"
```
