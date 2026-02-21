"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

/* ───────── Product type ───────── */
export interface Product {
  id: string;
  name: string;
  tagline: string;
  bg: string;
  badge: string | null;
  badgeColor: string;
  ingredients: string[];
  price: number;
  original: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "classic-herb",
    name: "Classic Herb Mayo",
    tagline: "The OG. Cleanest mayo. Ever.",
    bg: "#1a2e12",
    badge: "Bestseller",
    badgeColor: "bg-[var(--green-primary)]",
    ingredients: ["Basil", "Oregano", "Olive Oil", "Lemon", "Free-Range Eggs"],
    price: 249,
    original: 349,
  },
  {
    id: "roasted-garlic",
    name: "Roasted Garlic Herb",
    tagline: "Slow-roasted. Bold flavour.",
    bg: "#2e2210",
    badge: "New",
    badgeColor: "bg-[var(--gold)]",
    ingredients: ["Roasted Garlic", "Rosemary", "Thyme", "Mustard"],
    price: 279,
    original: 379,
  },
  {
    id: "spicy-chipotle",
    name: "Spicy Chipotle Herb",
    tagline: "A fiery kick. No regrets.",
    bg: "#2e1515",
    badge: null,
    badgeColor: "",
    ingredients: ["Chipotle", "Cilantro", "Lime", "Smoked Paprika"],
    price: 279,
    original: 379,
  },
  {
    id: "mint-dill",
    name: "Mint & Dill Mayo",
    tagline: "Refreshing. Garden fresh.",
    bg: "#122e28",
    badge: "Limited",
    badgeColor: "bg-[var(--green-primary)]",
    ingredients: ["Fresh Mint", "Dill", "Lemon Zest", "Black Pepper"],
    price: 299,
    original: 399,
  },
  {
    id: "truffle-herb",
    name: "Truffle Herb Mayo",
    tagline: "Gourmet. In a jar.",
    bg: "#211a2e",
    badge: null,
    badgeColor: "",
    ingredients: ["Truffle Oil", "Parsley", "Chives", "Sea Salt"],
    price: 449,
    original: 549,
  },
  {
    id: "fulness-box",
    name: "The Fulness Box",
    tagline: "Classic + Garlic + Chipotle",
    bg: "#1a2e1a",
    badge: "Value",
    badgeColor: "bg-[var(--gold)]",
    ingredients: ["3 Flavours", "Great Value", "Gift Ready"],
    price: 699,
    original: 999,
  },
];

interface CartContextType {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  totalSavings: number;
  addItem: (productId: string, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  getProduct: (productId: string) => Product | undefined;
}

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "fulness-cart-items";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: { productId: string; quantity: number }[] = JSON.parse(stored);
        const hydrated = parsed
          .map((s) => {
            const product = PRODUCTS.find((p) => p.id === s.productId);
            return product ? { product, quantity: s.quantity } : null;
          })
          .filter(Boolean) as CartItem[];
        setItems(hydrated);
      }
    } catch {
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const serialized = items.map((i) => ({
      productId: i.product.id,
      quantity: i.quantity,
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized));
    const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
    localStorage.setItem("fulness-cart", String(totalCount));
    window.dispatchEvent(new Event("cart-update"));
  }, [items, hydrated]);

  const getProduct = useCallback(
    (productId: string) => PRODUCTS.find((p) => p.id === productId),
    []
  );

  const addItem = useCallback(
    (productId: string, qty = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === productId);
        if (existing) {
          return prev.map((i) =>
            i.product.id === productId
              ? { ...i, quantity: i.quantity + qty }
              : i
          );
        }
        return [...prev, { product, quantity: qty }];
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.product.id === productId ? { ...i, quantity: qty } : i
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((s, i) => s + i.quantity, 0);
  const totalPrice = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const totalSavings = items.reduce(
    (s, i) => s + (i.product.original - i.product.price) * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        totalSavings,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
