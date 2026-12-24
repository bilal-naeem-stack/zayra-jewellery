"use client";
import { createContext, useContext, useState, useEffect } from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Page load hone par localStorage se data uthana
  useEffect(() => {
    const savedCart = localStorage.getItem("aurelia_cart");
    const savedWishlist = localStorage.getItem("aurelia_wishlist");
    const savedUser = localStorage.getItem("zayra_current_user");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedUser) setUser(JSON.parse(savedUser));
    setIsLoaded(true);
  }, []);

  // Data change hone par localStorage mein save karna
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("aurelia_cart", JSON.stringify(cart));
      localStorage.setItem("aurelia_wishlist", JSON.stringify(wishlist));
    }
  }, [cart, wishlist, isLoaded]);

  // Cart functions
  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + quantity } : item
        );
      }
      return [...prev, { ...product, qty: quantity }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  // Wishlist toggle
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Auth functions
  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("zayra_users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) {
      return {
        success: false,
        message: "An account with this email already exists.",
      };
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("zayra_users", JSON.stringify(users));
    localStorage.setItem("zayra_current_user", JSON.stringify({ name, email }));
    setUser({ name, email });
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("zayra_users") || "[]");
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      return { success: false, message: "Invalid email or password." };
    }
    const currentUser = { name: found.name, email: found.email };
    localStorage.setItem("zayra_current_user", JSON.stringify(currentUser));
    setUser(currentUser);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("zayra_current_user");
    setUser(null);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        isInWishlist,
        cartCount,
        cartTotal,
        user,
        signup,
        login,
        logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);