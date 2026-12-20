# Scroll Experience

A motion-led, single-page UI experiment by Harikrishnan K. The site turns scrolling into the primary interaction: visitors move through a sequence of animated scenes, typography, visual transitions, and small moments of cheeky feedback. It is designed as a showcase of interface craft and interaction design, rather than a conventional project-list portfolio.

## Experience and interaction principles

- **Scroll as narrative:** each scene uses the visitor's movement to reveal the next beat, creating a paced visual story.
- **Curiosity and playful friction:** short prompts and teasing copy invite continued exploration. The tone gently jokes with the visitor while keeping the experience friendly.
- **Motion with purpose:** scroll-linked transforms, scene transitions, and animated artwork give each passage a distinct feeling and connect the sequence.
- **Visual feedback:** hover and pointer treatments, responsive navigation, and small state changes make the interface feel present.
- **Responsive presentation:** layouts and typography adapt across desktop, laptop, tablet, and mobile so the story remains accessible on smaller screens.

## Features

- Long-form, scroll-driven single-page experience
- Animated visual scenes and typography
- Persistent identity and social links
- Responsive menu and layout behavior
- Custom artwork, image assets, and motion JSON assets
- Reduced-motion handling where supported by the stylesheet

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Webflow interaction and Lottie-compatible animation assets
- Node.js static preview server for local development

## Project structure

```text
.
├── index.html             # Page structure, content, and interaction markup
├── css/
│   ├── normalize.css      # Browser normalization
│   ├── components.css     # Component and layout styles
│   └── dont-scroll-down.css # Experience styling, responsive rules, motion states
├── js/
│   ├── dont-scroll-down.js # Interaction runtime
│   ├── copy-to-clipboard.js
│   └── jquery.min.js       # Bundled dependency used by the original interaction layer
├── images/                # Brand, illustration, and background assets
├── documents/             # Project reference documents
├── videos/                # Video assets
├── tmp/                   # Local project assets
├── package.json
└── server.mjs             # Local static preview server
```

## Requirements

- Node.js 18 or later
- npm (ships with Node.js)

## Run locally

```bash
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). The server reads static files from the project root and uses the `PORT` environment variable when provided.

## Build and deployment

This is a static site and does not require a build step. For Vercel, select the project root, choose **Other** as the framework preset, leave the build command empty, and use `.` as the output directory. The included `vercel.json` applies the recommended static asset caching and clean URL behavior.

Deploy with the Vercel CLI after linking the project to a Vercel account:

```bash
npx vercel
npx vercel --prod
```

## Accessibility and performance notes

- Use semantic links for navigation and provide meaningful alternative text for content images.
- Keep interactive targets keyboard reachable and preserve visible focus styles.
- Decorative visual layers should not intercept pointer input or expose redundant screen-reader content.
- Respect reduced-motion preferences when extending the animation system.
- Large media and animation assets affect first-load performance; optimize and compress them before production changes.

## Content and customization

Update the page markup in `index.html`, styles in `css/`, interaction logic in `js/`, and media under `images/` or `videos/`. Social profile URLs and contact links are in the header and menu markup in `index.html`.

## License

No license has been specified. All rights remain with the author unless a license is added to this repository.
