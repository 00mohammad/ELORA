# ÉLORA — Premium Fashion Store

**A considered approach to everyday elegance.**

ÉLORA is a responsive premium fashion e-commerce storefront inspired by quiet luxury, timeless silhouettes, and editorial design.

Built with React 19 and Vite, the project focuses on creating a refined shopping experience through clean architecture, reusable components, and thoughtful UI interactions.

**Live Demo:** https://00mohammad.github.io/ELORA/

**GitHub Repository:** https://github.com/00mohammad/ELORA

## Preview

<img src="./docs/preview-desktop.png.png" alt="ÉLORA desktop preview" width="100%" />

<img src="./docs/preview-mobile.png.png" alt="ÉLORA mobile preview" width="260" />

## Features

- **Responsive Design** — Optimized for desktop, tablet, and mobile.
- **Editorial Homepage** — Premium visual presentation and curated collections.
- **Product Catalog** — 24 structured mock products.
- **Advanced Filtering** — Category, price, stock, search, and sorting.
- **Product Details** — Image gallery, size and color selection, and quantity controls.
- **Shopping Bag** — Persistent cart with LocalStorage.
- **Wishlist** — Save favorite products across sessions.
- **Shopping Experience** — Cart subtotal and free-shipping threshold calculation.
- **Collections & About** — Dedicated brand and collection pages.
- **Toast Notifications** — Feedback for user interactions.

## Tech Stack

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| React 19     | UI development                 |
| Vite         | Development and build tooling  |
| JavaScript   | Application logic              |
| React Router | Client-side routing            |
| Context API  | Global state management        |
| LocalStorage | Persistent cart and wishlist   |
| CSS          | Styling and responsive layouts |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/00mohammad/ELORA.git
cd ELORA
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
public/
└── images/          # Bundled product and hero photography

src/
├── components/
│   ├── Layout.jsx
│   └── ProductCard.jsx
├── context/
│   └── StoreContext.jsx
├── data/
│   └── products.js
├── pages/
│   └── Pages.jsx
├── App.jsx
├── main.jsx
└── styles.css

docs/                # README screenshots
index.html
vite.config.js
package.json
```

## Deployment

The demo is hosted on GitHub Pages under the `/ELORA/` sub-path, so `vite.config.js` sets:

```js
export default defineConfig({
  base: "/ELORA/",
  plugins: [react()],
});
```

All local assets are referenced with `import.meta.env.BASE_URL` so they resolve correctly both in development and in production.

## Challenges & Learnings

- **Asset paths on GitHub Pages** — Images loaded from absolute paths or external hosts failed on some devices. Bundling the photography inside `public/images` and building URLs with `import.meta.env.BASE_URL` made the demo reliable on every network, including mobile.
- **State persistence** — Cart and wishlist are managed with the Context API and synced to LocalStorage so they survive page reloads.

## Demo Limitations

ÉLORA is a complete front-end storefront built as a portfolio project. Everything runs in the browser, so the following are intentionally out of scope:

- Real payment gateway integration
- Backend and database (products are static mock data)
- Server-side authentication

Product photography is sourced from Unsplash and bundled with the project. Newsletter submission is a local UI demonstration.

## Design Direction

**Visual Identity:** Quiet Luxury / Editorial

- Warm neutral color palette
- Minimal layouts
- Elegant editorial typography
- Timeless product presentation
- Responsive user experience

## Author

**Mohammad Honarmand**

Front-End Developer | UI/UX Enthusiast

- GitHub: https://github.com/00mohammad
- Instagram: https://www.instagram.com/honarmand.dev/

---

_ÉLORA — The Art of Everyday Elegance._
