# nikhilrajput63.github.io

Personal academic homepage, served by GitHub Pages at https://nikhilrajput63.github.io.
Plain HTML, CSS and JavaScript: no build step, no framework.

## Structure

```
index.html              Homepage (hero, about, featured PhD proposal, Profile and CV cards)
profile/index.html      Profile: position, supervisors, news, hobbies, gallery, contact
                        (photos go in assets/img/; see the HTML comments for where)
                        (the homepage uses resized copies in assets/img/home/)
cv/index.html           CV (placeholder, to be filled in)
phd-proposal/
  index.html            PhD proposal with two versions:
                        #glance   = Short Proposal, a one-minute read (default)
                        #detailed = Full Proposal, with all figures
  proposal.js           Version switch, hero waveform, STNO demo, count-up numbers
assets/
  css/site.css          Shared design system (colours, type, cards, top bar, motion)
  css/home.css          Homepage only
  css/proposal.css      Proposal page only (figures, tables, timeline)
  js/head.js            Applies saved theme and motion setting before first paint
  js/site.js            Theme toggle, motion toggle, reveal on scroll, reading progress
404.html                Friendly "page not found"
.nojekyll               Serve files as they are
```

## Adding a new section (e.g. publications, projects, CV)

1. Copy `phd-proposal/index.html` into a new folder, e.g. `publications/index.html`,
   keep the `<head>` and top bar, and replace the `<main>` content.
2. Link it in the homepage nav (`index.html`, `<nav class="nav">`) and turn its
   "Coming soon" card in the `#more` section into a link.

## Editing the proposal

- The Short Proposal is the one block `<div class="only-glance" id="short">`. Keep it short
  (one minute, two figures). All other sections have the class `only-detailed` (Full Proposal).
- The figures are inline SVG inside `phd-proposal/index.html`, so text in them can be edited directly.
- Name, supervisor and institution: see the HTML comment near the top of `phd-proposal/index.html`
  and the brand text in both pages' top bar.

## Motion and accessibility

Animations are gentle (fade-ins, bars that grow, slow dashed data-flow lines) and run only
when the visitor's system allows motion. Visitors can also pause them with the
"Pause motion" button; the choice is remembered. Light and dark themes follow the system
and can be switched with the half-moon button.
