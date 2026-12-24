"use client";
import { FiShoppingCart, FiCheck } from "react-icons/fi";
import { useState } from "react";
import { addToCart } from "@/shared/lib/cart";

export default function AddToCart({ slug, icon }) {
  const [added, setAdded] = useState(false);
  return (
    <button type="button" onClick={() => { addToCart(slug); setAdded(true); }} className={icon ? "grid place-items-center rounded-full" : "rounded-full bg-primary px-6 py-2 text-xs font-semibold text-white"}>
      {icon && (added ? <FiCheck /> : <FiShoppingCart />)}
      <span className={icon ? "sr-only" : undefined}>{added ? "Added to cart" : "Add to Cart"}</span>
    </button>
  );
}
