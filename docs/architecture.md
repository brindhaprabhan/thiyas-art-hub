# Architecture & technology overview

## High-level architecture

```mermaid
flowchart LR
  repo["GitHub repository<br/>main branch · root folder"]
  pages["GitHub Pages<br/>static hosting"]

  subgraph browser["Visitor's browser"]
    html["index.html<br/>Page structure and content"]
    css["styles.css<br/>Responsive presentation"]
    js["script.js<br/>Gallery filters and enquiry form"]
    logo["assets/<br/>Brand logo"]
    html --> css
    html --> js
    html --> logo
  end

  images["Unsplash<br/>Temporary sample artwork images"]
  email["Visitor's email app<br/>Prefilled draft"]
  instagram["Instagram<br/>@thiyas_art_hub"]
  limits["No application server<br/>No database or payment processing"]

  repo -->|"GitHub Pages publishes main / root"| pages
  pages -->|"HTTPS serves static files"| html
  js -->|"Loads sample gallery images"| images
  browser -->|"mailto link; visitor sends email"| email
  browser -->|"Profile link"| instagram
  browser -.-> limits
```

## Technology and responsibilities

| Part | Technology | Responsibility |
| --- | --- | --- |
| Structure and content | HTML5 | Portfolio sections, artwork cards, navigation and enquiry form |
| Visual design | CSS3 | Responsive layouts, typography, artwork presentation and mobile menu styling |
| Interactions | Vanilla JavaScript | Gallery category filters and composing an enquiry email |
| Static asset | PNG logo in `assets/` | Thiya's Art Hub brand logo |
| Artwork imagery | Unsplash image URLs | Temporary gallery and decorative samples; replace with Brindha's own work before launch |
| Hosting | GitHub Pages | Serves the repository's `main` branch root over HTTPS |

## What happens when someone visits

1. GitHub Pages serves the static website files from `main` at the repository root.
2. The visitor's browser renders the HTML and loads the stylesheet, JavaScript and logo.
3. The JavaScript filters the sample gallery in the browser. Artwork images currently load from Unsplash.
4. An enquiry opens a prefilled `mailto:` draft in the visitor's email app. The visitor reviews and sends it themselves.
5. Instagram links open the `@thiyas_art_hub` profile.

There is no application server, database, payment gateway, shopping cart or server-side form handling. The site has no build step or GitHub Actions workflow; GitHub Pages publishes directly from the selected branch. The static files can also be hosted later on Vercel or AWS.
