# ÉLORA — Premium Fashion Store

**A considered approach to everyday elegance.**

ÉLORA is a responsive premium fashion e-commerce storefront inspired by quiet luxury, timeless silhouettes, and editorial design.

Built with React 19 and Vite, the project focuses on creating a refined shopping experience through clean architecture, reusable components, and thoughtful UI interactions.

**Live Demo:** https://00mohammad.github.io/ELORA/

**GitHub Repository:** https://github.com/00mohammad/ELORA

## Preview

A minimalist fashion storefront featuring warm neutral tones, elegant typography, and editorial product presentation.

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

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| React Router | Client-side routing |
| Context API | Global state management |
| LocalStorage | Persistent cart and wishlist |
| CSS | Styling and responsive layouts |

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/00mohammad/ELORA.git
```

Navigate to the project directory:

```bash
cd ELORA
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Structure

```text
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

index.html
vite.config.js
package.json
```

## Demo Limitations

ÉLORA is currently a front-end portfolio project.

The following features are not included:

- Real payment processing
- Backend integration
- Secure authentication
- Account management
- Order history
- Live inventory management

Product photography is loaded from Unsplash and requires an internet connection. Newsletter submission is currently a local UI demonstration.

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

*ÉLORA — The Art of Everyday Elegance.*