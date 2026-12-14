# ÉLORA — Premium Fashion Store

A responsive premium fashion storefront built with React 19, Vite, JavaScript, React Router, Context API and standard CSS. The visual direction is quiet luxury with editorial typography, warm neutrals and considered product photography.

## Included in this starter release
- Editorial home page, responsive navigation and footer
- Shop with category, price and stock filters plus sorting and search
- 24 structured mock products and product detail pages
- Product gallery, size/colour selection and stock-aware quantity controls
- Persistent shopping bag and wishlist using LocalStorage
- Cart subtotal and complimentary-shipping threshold calculation
- Collections and brand story pages
- Responsive mobile layouts and toast feedback

## Run locally
1. Install Node.js 20 or newer.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown by Vite.
5. Run `npm run build` to create a production build.

## Demo limitations
This is a front-end portfolio demo. Checkout, real payment processing, secure authentication, account management, order history and backend inventory are not included in this first implementation phase. Product photography is loaded from Unsplash and requires an internet connection. Newsletter submission is a local UI demonstration only.

## Project structure
```
src/
  components/  Shared header, footer, product card and toast
  context/     Cart and wishlist state with LocalStorage
  data/        Structured mock product catalog
  pages/       Home, shop, product, cart, wishlist, collections, about
  App.jsx      Routes and application shell
  main.jsx     React entry point
  styles.css   Design system and responsive styles
```
