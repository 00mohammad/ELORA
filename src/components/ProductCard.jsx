import { Link } from "react-router-dom";
import { Heart, ArrowUpRight } from "lucide-react";
import { useStore } from "../context/StoreContext";
export default function ProductCard({ product }) {
  const { wishlist, toggleWishlist } = useStore();
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to={`/product/${product.slug}`}>
          <img loading="lazy" src={product.images[0]} alt={product.name} />
        </Link>
        {product.isNew && <span className="product-tag">NEW ARRIVAL</span>}
        <button
          className={`wish-btn ${wishlist.includes(product.id) ? "selected" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label="Save to wishlist"
        >
          <Heart
            size={17}
            fill={wishlist.includes(product.id) ? "currentColor" : "none"}
          />
        </button>
        <Link className="quick-view" to={`/product/${product.slug}`}>
          DISCOVER <ArrowUpRight size={14} />
        </Link>
      </div>
      <div className="product-meta">
        <div>
          <span>{product.name}</span>
          <small>{product.category}</small>
        </div>
        <strong>${product.price.toFixed(2)}</strong>
      </div>
    </article>
  );
}
