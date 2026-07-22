# Responsive Portfolio Site

Static personal portfolio for Ammar Yasser, built for the HTML, CSS, responsive design, and accessibility assignment.

## Links

- Live URL: add the Netlify or Vercel deployment URL here after publishing
- GitHub repo: add the repository URL here after pushing
- Lighthouse result: add the mobile Lighthouse screenshot in `reports/` after running the audit

## Features

- Semantic one-page portfolio with header, main sections, case-study articles, contact form, and footer
- Responsive Flexbox and CSS Grid layouts
- Dark mode toggle persisted in `localStorage`
- System color preference fallback with `prefers-color-scheme`
- Three case-study sections with optimized WebP images
- Accessible labels, focus states, alt text, skip link, and live form status
- No paid services, private credentials, build tools, or framework dependencies

## Tech Used

- HTML
- CSS
- JavaScript for the theme toggle, mobile menu, and form behavior
- Responsive design
- Accessibility

## Setup

Open `index.html` directly in a browser, or run a small local static server:

```bash
python -m http.server 4173
```

Then visit:

```text
http://localhost:4173
```

## Deployment

This project is static, so it can be deployed by dragging the project folder into Netlify Drop or by importing the GitHub repo into Netlify or Vercel.

No build command is required. Use the project root as the publish directory.

## Lighthouse Target

The target is 90 or higher on mobile for:

- Performance
- Accessibility
- Best Practices
- SEO

Run Lighthouse against the deployed URL or the local server and save the report screenshot in the `reports` folder before submission.

## Reflection

The first version stays intentionally small: one clear portfolio flow where a visitor can read the intro, compare three pieces of work, switch color themes, and contact Ammar. The main focus was balancing the reference portfolio's polished glass design with fast static HTML, responsive CSS, and accessible controls that are easy to inspect and maintain.
