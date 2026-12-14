import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useStore } from "../context/StoreContext";
export function Header() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const { cart, wishlist } = useStore();
  const nav = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    nav(`/search?q=${encodeURIComponent(q)}`);
    setSearch(false);
    setOpen(false);
  };
  return (
    <>
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON ORDERS OVER $200 <span>—</span> DISCOVER THE
        NEW SEASON
      </div>
      <header className="header">
        <button
          className="icon-btn mobile-only"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <Link to="/" className="wordmark">
          ÉLORA<span>®</span>
        </Link>
        <nav className="desktop-nav">
          <NavLink to="/shop">SHOP</NavLink>
          <NavLink to="/collections">COLLECTIONS</NavLink>
          <NavLink to="/about">OUR STORY</NavLink>
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn"
            aria-label="Search"
            onClick={() => setSearch(!search)}
          >
            <Search />
          </button>
          <Link
            className="icon-btn desktop-only"
            to="/wishlist"
            aria-label="Wishlist"
          >
            <Heart />
            <i>{wishlist.length}</i>
          </Link>
          <Link
            className="icon-btn bag-link"
            to="/cart"
            aria-label="Shopping bag"
          >
            <ShoppingBag />
            <i>{cart.reduce((n, x) => n + x.quantity, 0)}</i>
          </Link>
        </div>
      </header>
      {search && (
        <form className="search-strip" onSubmit={submit}>
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the collection..."
          />
          <button>SEARCH</button>
        </form>
      )}
      {open && (
        <nav className="mobile-nav">
          <Link onClick={() => setOpen(false)} to="/shop">
            Shop <ArrowUpRight />
          </Link>
          <Link onClick={() => setOpen(false)} to="/collections">
            Collections <ArrowUpRight />
          </Link>
          <Link onClick={() => setOpen(false)} to="/about">
            Our Story <ArrowUpRight />
          </Link>
          <Link onClick={() => setOpen(false)} to="/wishlist">
            Wishlist <ArrowUpRight />
          </Link>
        </nav>
      )}
    </>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="wordmark footer-logo">
            ÉLORA<span>®</span>
          </Link>
          <p>Considered pieces for a life well lived.</p>
        </div>
        <div>
          <b>EXPLORE</b>
          <Link to="/shop">Shop all</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/about">Our story</Link>
        </div>
        <div>
          <b>CLIENT CARE</b>
          <a href="mailto:care@elora.example">Contact</a>
          <Link to="/shipping">Shipping & returns</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
        <div>
          <b>THE ÉLORA LETTER</b>
          <p>
            Notes on considered living, new arrivals and things worth keeping.
          </p>
          <Newsletter />
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ÉLORA STUDIO</span>
        <span>DESIGNED TO LAST. MADE TO BE LIVED IN.</span>
        <span>INSTAGRAM ↗</span>
      </div>
    </footer>
  );
}
function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <input
        type="email"
        required
        placeholder="Your email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button aria-label="Subscribe">→</button>
      {done && <small>Thank you for joining us.</small>}
    </form>
  );
}
export function Toast() {
  const { toast } = useStore();
  return toast ? (
    <div className="toast" role="status">
      {toast}
    </div>
  ) : null;
}
