import { createContext, useContext, useEffect, useMemo, useState } from "react";
const StoreContext = createContext(null);
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => read("elora-cart", []));
  const [wishlist, setWishlist] = useState(() => read("elora-wishlist", []));
  const [toast, setToast] = useState("");
  useEffect(
    () => localStorage.setItem("elora-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("elora-wishlist", JSON.stringify(wishlist)),
    [wishlist],
  );
  const notify = (s) => {
    setToast(s);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2400);
  };
  const addToCart = (product, size, color, quantity = 1) => {
    if (!size || !color) {
      notify("Please select a size and colour.");
      return;
    }
    setCart((old) => {
      const key = `${product.id}-${size}-${color}`;
      const found = old.find((x) => x.key === key);
      return found
        ? old.map((x) =>
            x.key === key
              ? {
                  ...x,
                  quantity: Math.min(product.stock, x.quantity + quantity),
                }
              : x,
          )
        : [
            ...old,
            {
              key,
              productId: product.id,
              size,
              color,
              quantity: Math.min(product.stock, quantity),
            },
          ];
    });
    notify("Added to your bag");
  };
  const removeFromCart = (key) => {
    setCart((x) => x.filter((i) => i.key !== key));
    notify("Item removed");
  };
  const updateQuantity = (key, quantity) =>
    setCart((x) =>
      x.map((i) =>
        i.key === key
          ? { ...i, quantity: Math.max(1, Math.min(99, quantity)) }
          : i,
      ),
    );
  const toggleWishlist = (id) => {
    setWishlist((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
    notify(
      wishlist.includes(id) ? "Removed from saved pieces" : "Added to wishlist",
    );
  };
  const value = useMemo(
    () => ({
      cart,
      wishlist,
      toast,
      notify,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      setCart,
    }),
    [cart, wishlist, toast],
  );
  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
export const useStore = () => useContext(StoreContext);
