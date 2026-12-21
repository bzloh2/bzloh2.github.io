# Brian Loh - Personal Portfolio Website

This repository contains the source code for my personal portfolio website, showcasing my professional career, technical skills, and projects as a Growth Software Engineer.

## 🌐 Live Website
Check out the live website at: [bzloh2.github.io](https://bzloh2.github.io)

## 🛠️ Technologies
- **HTML5** & **CSS3**: Clean, responsive layout with modern alternating sections and custom styles.
- **JavaScript**: Smooth scrolling navigation and dynamic scroll-fade entry animations.

## 🚀 Setup & Local Preview
To preview the website locally:
1. Clone the repository.
2. Serve the directory locally:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## Window Smusher download page
The `/downloads/` page explains how to download Window Smusher, copy it from the DMG into Applications, and grant the required Accessibility permission. Its download button serves the universal test DMG from this site's public GitHub Pages files. The current test build is ad-hoc signed and not notarized, so macOS may show a security warning.

## Shared Navigation
The navigation is rendered from `js/nav.js` so its links and behavior stay consistent across portfolio pages. To use it on a new page, include `css/nav.css` in the page `<head>` and add `<script src="/js/nav.js"></script>` immediately after the opening `<body>` tag. The active page is highlighted automatically.

Downloads stays last in the shared navigation. Run `node --test tests/navigation.test.cjs` to check link order, active states, and shared navigation on every portfolio page. The Pages deployment runs this check automatically.
