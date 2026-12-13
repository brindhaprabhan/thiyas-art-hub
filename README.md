# Thiya's Art Hub

A responsive static portfolio and enquiry site for Thiya's artwork. It uses plain HTML, CSS and JavaScript—no build step, framework, or payment service.

## Run locally

Open `index.html` in a browser. The gallery photos are temporary Unsplash sample images; replace them with Thiya's own images before launch.

## Personalize the site

- Replace the sample entries and image IDs in `script.js` with real artwork titles, categories, descriptions and image paths.
- Replace the photos in `assets/` with portfolio images and update the image paths in `script.js` and `styles.css`.
- Update the Instagram URL and enquiry email in `index.html` and the `emailAddress` value in `script.js`.
- The enquiry form opens a prefilled email in the visitor's email app. It does not collect or store submissions and does not take payment.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the root of the `main` branch to GitHub Pages whenever changes are pushed. In the repository's **Settings → Pages**, select **GitHub Actions** as the build and deployment source if Pages is not already enabled.

The site can later be hosted on Vercel, AWS, or another static host without changing its source structure.
