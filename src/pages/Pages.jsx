import { useMemo, useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
  Trash2,
  SlidersHorizontal,
  Check,
} from "lucide-react";
import { products } from "../data/products";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
export function Home() {
  return (
    <>
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow light">THE NEW SEASON — 2026</span>
          <h1>
            Less, but
            <br />
            <em>better.</em>
          </h1>
          <p>
            A quieter kind of statement. Discover considered essentials designed
            to become part of your story.
          </p>
          <Link className="button button-light" to="/shop">
            EXPLORE THE COLLECTION <ArrowUpRight size={15} />
          </Link>
        </div>
        <span className="hero-index">
          01 / 04 — THE ART OF EVERYDAY ELEGANCE
        </span>
      </section>
      <section className="intro section-wrap">
        <span className="eyebrow">A STUDY IN SIMPLICITY</span>
        <h2>
          Pieces that speak
          <br />
          without <em>trying.</em>
        </h2>
        <p>
          We believe in a wardrobe built with intention. Thoughtful design,
          tactile fabrics and enduring silhouettes — made for the everyday
          extraordinary.
        </p>
      </section>
      <section className="section-wrap collection-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>The edit</h2>
          </div>
          <Link className="text-link" to="/shop">
            VIEW ALL PIECES <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((p) => p.isFeatured)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
      <section className="campaign">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=90" />
        <div>
          <span className="eyebrow light">THE ESSENTIALS COLLECTION</span>
          <h2>
            Made for
            <br />
            <em>your own rhythm.</em>
          </h2>
          <Link to="/collections" className="button button-light">
            DISCOVER THE EDIT <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
      <section className="quote section-wrap">
        <span className="eyebrow">OUR PHILOSOPHY</span>
        <p>
          “Elegance is not about being noticed.
          <br />
          It is about being <em>remembered.</em>”
        </p>
        <span className="quote-credit">THE ÉLORA POINT OF VIEW</span>
      </section>
    </>
  );
}
export function Shop() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [max, setMax] = useState(500);
  const [onlyStock, setOnlyStock] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const query = params.get("q") || "";
  const items = useMemo(() => {
    let a = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.price <= max &&
        (!onlyStock || p.stock > 0) &&
        (!query ||
          `${p.name} ${p.category}`
            .toLowerCase()
            .includes(query.toLowerCase())),
    );
    if (sort === "Price: Low to High") a.sort((x, y) => x.price - y.price);
    if (sort === "Price: High to Low") a.sort((x, y) => y.price - x.price);
    if (sort === "Newest") a.sort((x, y) => Number(y.id) - Number(x.id));
    if (sort === "Best Selling")
      a.sort((x, y) => y.reviewCount - x.reviewCount);
    return a;
  }, [category, max, onlyStock, sort, query]);
  return (
    <main className="page-wrap">
      <div className="page-title">
        <span className="eyebrow">THE ÉLORA WARDROBE</span>
        <h1>{query ? `Search: ${query}` : "All pieces"}</h1>
        <p>Considered design. Enduring form. Pieces to live in.</p>
      </div>
      <div className="shop-toolbar">
        <span>{items.length} PIECES</span>
        <div>
          <button
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={15} /> FILTERS
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort products"
          >
            <option>Featured</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Best Selling</option>
          </select>
        </div>
      </div>
      <div className="shop-layout">
        <aside className={`filters ${showFilters ? "filters-open" : ""}`}>
          <div className="filter-head">
            <b>REFINE</b>
            <button
              onClick={() => {
                setCategory("All");
                setMax(500);
                setOnlyStock(false);
              }}
            >
              CLEAR ALL
            </button>
          </div>
          <label className="filter-label">CATEGORY</label>
          {[
            "All",
            "Clothing",
            "Outerwear",
            "Knitwear",
            "Shirts",
            "Trousers",
            "Dresses",
            "Accessories",
          ].map((c) => (
            <button
              key={c}
              className={`category-option ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
          <div className="filter-divider" />
          <label className="filter-label" htmlFor="price-range">
            PRICE — UP TO ${max}
          </label>
          <input
            id="price-range"
            type="range"
            min="50"
            max="500"
            step="10"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
          />
          <label className="stock-check">
            <input
              type="checkbox"
              checked={onlyStock}
              onChange={(e) => setOnlyStock(e.target.checked)}
            />{" "}
            In stock only
          </label>
        </aside>
        <div className="product-grid shop-grid">
          {items.length ? (
            items.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="empty-state">
              <h2>No pieces found</h2>
              <p>Try adjusting your filters or search.</p>
              <button
                className="button button-dark"
                onClick={() => {
                  setCategory("All");
                  setMax(500);
                }}
              >
                CLEAR FILTERS
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
export function ProductDetail() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(0);
  const { addToCart, toggleWishlist, wishlist } = useStore();
  if (!p) return <NotFound />;
  return (
    <main className="detail-wrap">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / <Link to="/shop">SHOP</Link> /{" "}
        {p.name.toUpperCase()}
      </div>
      <div className="detail-grid">
        <div className="gallery">
          <div className="main-image">
            <img src={p.images[image]} alt={p.name} />
          </div>
          <div className="thumbs">
            {p.images.map((src, i) => (
              <button
                className={image === i ? "active" : ""}
                onClick={() => setImage(i)}
                key={src}
              >
                <img src={src} alt={`${p.name} view ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-info">
          <span className="eyebrow">ÉLORA — {p.category.toUpperCase()}</span>
          <h1>{p.name}</h1>
          <div className="detail-price">
            ${p.price.toFixed(2)}{" "}
            {p.originalPrice > p.price && (
              <del>${p.originalPrice.toFixed(2)}</del>
            )}
          </div>
          <p className="detail-description">{p.description}</p>
          <div className="choice-block">
            <div className="choice-title">
              SELECT SIZE{" "}
              <button
                onClick={() =>
                  alert(
                    "Size guide: XS  —  S  —  M  —  L  —  XL. For a more relaxed fit, size up.",
                  )
                }
              >
                SIZE GUIDE
              </button>
            </div>
            <div className="choice-row">
              {p.sizes.map((s) => (
                <button
                  className={size === s ? "chosen" : ""}
                  onClick={() => setSize(s)}
                  key={s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="choice-block">
            <div className="choice-title">
              SELECT COLOUR <span>{color}</span>
            </div>
            <div className="color-row">
              {p.colors.map((c) => (
                <button
                  className={color === c ? "chosen" : ""}
                  onClick={() => setColor(c)}
                  key={c}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="choice-block">
            <div className="choice-title">
              QUANTITY <span>{p.stock} AVAILABLE</span>
            </div>
            <div className="quantity">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus size={14} />
              </button>
              <span>{qty}</span>
              <button onClick={() => setQty(Math.min(p.stock, qty + 1))}>
                <Plus size={14} />
              </button>
            </div>
          </div>
          <button
            className="button button-dark add-button"
            onClick={() => addToCart(p, size, color, qty)}
          >
            ADD TO BAG — ${(p.price * qty).toFixed(2)}{" "}
            <ArrowUpRight size={16} />
          </button>
          <button className="save-button" onClick={() => toggleWishlist(p.id)}>
            <span>
              {wishlist.includes(p.id)
                ? "SAVED TO WISHLIST"
                : "ADD TO WISHLIST"}
            </span>
            <span>♡</span>
          </button>
          <div className="detail-note">
            <b>COMPLIMENTARY SHIPPING</b>
            <p>
              On all orders over $200. Thoughtfully packed and delivered to your
              door.
            </p>
          </div>
          <div className="detail-note">
            <b>COMPOSITION & CARE</b>
            <p>
              Designed with longevity in mind. Refer to the garment label for
              care instructions.
            </p>
          </div>
        </div>
      </div>
      <section className="related">
        <div className="section-heading">
          <h2>You may also like</h2>
          <Link className="text-link" to="/shop">
            VIEW ALL <ArrowRight size={15} />
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((x) => x.category === p.category && x.id !== p.id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
        </div>
      </section>
    </main>
  );
}
export function Cart() {
  const { cart, removeFromCart, updateQuantity } = useStore();
  const subtotal = cart.reduce(
    (n, i) => n + products.find((p) => p.id === i.productId).price * i.quantity,
    0,
  );
  const shipping = subtotal === 0 || subtotal >= 200 ? 0 : 12;
  return (
    <main className="page-wrap">
      <div className="page-title compact">
        <span className="eyebrow">YOUR SELECTION</span>
        <h1>Shopping bag</h1>
        <p>{cart.length} unique pieces in your bag</p>
      </div>
      {!cart.length ? (
        <div className="empty-state">
          <h2>Your bag is taking a moment.</h2>
          <p>There is nothing here just yet. Find something you love.</p>
          <Link className="button button-dark" to="/shop">
            DISCOVER THE COLLECTION
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => {
              const p = products.find((x) => x.id === item.productId);
              return (
                <article className="cart-item" key={item.key}>
                  <Link to={`/product/${p.slug}`}>
                    <img src={p.images[0]} alt={p.name} />
                  </Link>
                  <div className="cart-item-info">
                    <Link to={`/product/${p.slug}`}>{p.name}</Link>
                    <small>
                      {item.color} / {item.size}
                    </small>
                    <strong>${(p.price * item.quantity).toFixed(2)}</strong>
                    <div className="quantity">
                      <button
                        onClick={() =>
                          updateQuantity(item.key, item.quantity - 1)
                        }
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.key,
                            Math.min(p.stock, item.quantity + 1),
                          )
                        }
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.key)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </article>
              );
            })}
          </div>
          <aside className="order-summary">
            <span className="eyebrow">ORDER SUMMARY</span>
            <div>
              <span>Subtotal</span>
              <b>${subtotal.toFixed(2)}</b>
            </div>
            <div>
              <span>Shipping</span>
              <b>
                {shipping === 0 ? "COMPLIMENTARY" : `$${shipping.toFixed(2)}`}
              </b>
            </div>
            <p>
              {subtotal >= 200
                ? "Your order qualifies for complimentary shipping."
                : `You are $${(200 - subtotal).toFixed(2)} away from complimentary shipping.`}
            </p>
            <div className="summary-total">
              <span>ESTIMATED TOTAL</span>
              <strong>${(subtotal + shipping).toFixed(2)}</strong>
            </div>
            <button
              className="button button-dark"
              onClick={() =>
                alert(
                  "Checkout is the next implementation phase. Your bag is saved in this browser.",
                )
              }
            >
              CONTINUE TO CHECKOUT <ArrowRight size={16} />
            </button>
            <Link className="continue-link" to="/shop">
              CONTINUE SHOPPING
            </Link>
          </aside>
        </div>
      )}
    </main>
  );
}
export function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <main className="page-wrap">
      <div className="page-title compact">
        <span className="eyebrow">YOUR PERSONAL EDIT</span>
        <h1>Saved pieces</h1>
      </div>
      {items.length ? (
        <div className="product-grid">
          {items.map((p) => (
            <div key={p.id}>
              <ProductCard product={p} />
              <button
                className="remove-wish"
                onClick={() => toggleWishlist(p.id)}
              >
                REMOVE FROM SAVED
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>A collection of possibilities.</h2>
          <p>
            Save the pieces you love and find them here whenever you're ready.
          </p>
          <Link className="button button-dark" to="/shop">
            EXPLORE THE SHOP
          </Link>
        </div>
      )}
    </main>
  );
}
export function Collections() {
  return (
    <main className="page-wrap">
      <div className="page-title">
        <span className="eyebrow">THOUGHTFULLY PUT TOGETHER</span>
        <h1>The collections</h1>
        <p>Edits for every chapter, every season.</p>
      </div>
      <div className="collection-list">
        {[
          [
            "New Arrivals",
            "A fresh perspective on everyday dressing.",
            "photo-1539109136881-3be0616acf4b",
          ],
          [
            "The Essentials",
            "The foundations of a considered wardrobe.",
            "photo-1483985988355-763728e1935b",
          ],
          [
            "Best Sellers",
            "The pieces you return to, season after season.",
            "photo-1490481651871-ab68de25d43d",
          ],
        ].map(([name, desc, img], i) => (
          <Link
            className="collection-tile"
            to={`/shop?collection=${encodeURIComponent(name)}`}
            key={name}
          >
            <img
              src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=1200&q=85`}
            />
            <div>
              <span>0{i + 1} / COLLECTION</span>
              <h2>{name}</h2>
              <p>{desc}</p>
              <b>
                EXPLORE <ArrowUpRight size={15} />
              </b>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
export function About() {
  return (
    <main className="page-wrap about-page">
      <div className="page-title">
        <span className="eyebrow">THE ÉLORA POINT OF VIEW</span>
        <h1>
          Beauty in the
          <br />
          <em>considered.</em>
        </h1>
      </div>
      <img
        className="about-image"
        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=90"
      />
      <div className="about-copy">
        <h2>
          A little less noise.
          <br />A little more <em>meaning.</em>
        </h2>
        <p>
          ÉLORA is a study in modern simplicity. We create considered pieces
          that move effortlessly through everyday life — guided by thoughtful
          design, enduring silhouettes and the belief that what we keep should
          matter.
        </p>
      </div>
    </main>
  );
}
export function NotFound() {
  return (
    <main className="empty-state not-found">
      <span className="eyebrow">404 — PAGE NOT FOUND</span>
      <h1>
        Not all who wander
        <br />
        <em>are lost.</em>
      </h1>
      <p>The page you're looking for may have moved.</p>
      <Link className="button button-dark" to="/">
        RETURN HOME
      </Link>
    </main>
  );
}
