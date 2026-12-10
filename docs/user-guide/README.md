# GoLyt Website User Guide

Combined traveller + partner portal walkthrough for the public GoLyt website (**Website V2**).

Covers **Book Bag Transfer** (retail + optional excess kg), Track My Bag with **access code**, public Support / Lost & Found, and the partner portal at `#/partner` (New Partner / Partner Login).

## Deliverables

- `GoLyt-Website-User-Guide.pdf` — branded PDF (primary)
- `golyt-website-user-guide.html` — source HTML used to print the PDF
- `GoLyt-Customer-User-Guide.pdf` / `golyt-customer-user-guide.html` — traveller-focused guide
- `GoLyt-Partner-Portal-User-Guide.pdf` / `golyt-partner-portal-user-guide.html` — partner appendix
- `logo.png` — cover logo
- `screenshots/public/` — captured UI screenshots (re-capture after major UI changes)

## V2 highlights reflected in the guides

- Primary nav: How it works · Track · Partner Portal · Support · Book Bag Transfer · EN/DE
- Tracking UI: bag number + **access code** (API `token` unchanged)
- Support and tracking: **no account required**
- Hotel delivery end state (not a collection desk)
- Partner access: New Partner / Partner Login tabs; no demo credentials on the public screen

## Regenerate PDFs

```bash
cd docs/user-guide
google-chrome --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=GoLyt-Website-User-Guide.pdf \
  "file://$PWD/golyt-website-user-guide.html"

google-chrome --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=GoLyt-Customer-User-Guide.pdf \
  "file://$PWD/golyt-customer-user-guide.html"

google-chrome --headless --no-sandbox --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=GoLyt-Partner-Portal-User-Guide.pdf \
  "file://$PWD/golyt-partner-portal-user-guide.html"
```
