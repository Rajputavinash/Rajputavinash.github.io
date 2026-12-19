# Avinash — Developer Portfolio

A clean, fast, responsive personal portfolio website built with zero-dependency HTML, CSS, and JavaScript.

## Features

- Dark and light theme toggle (saved in `localStorage`)
- Interactive project category filtering with live counts
- Detailed project modal with keyboard navigation (`Esc`, `←`, `→`)
- Bespoke CSS/SVG project preview cards (no external image dependencies)
- Smooth scroll reveals and active section scroll-spy navigation
- One-click email copy with toast feedback
- Client-side validated contact form with a ready-to-send `mailto:` draft link
- Responsive mobile drawer navigation and accessible keyboard focus states

## Run Locally

Open `index.html` directly in your browser, or run a local server:

```bash
cd /home/avinash/Work/avinash-portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize Your Details

All content is centralized in [`data.js`](data.js). Update:

- `profile` — name, headline, bio, email, location, socials, and hero stats
- `about` — story paragraphs and engineering principles
- `skills` — grouped technologies and capabilities
- `projects` — titles, descriptions, tags, highlights, preview visuals (`kanban`, `terminal`, `chart`, `notes`), and links
- `experience` — timeline entries
