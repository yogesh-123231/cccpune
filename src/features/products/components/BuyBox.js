"use client";
import { useState } from "react";
import { toggleWishlist, useWishlist } from "@/shared/lib/wishlist";
import { addToCart } from "@/shared/lib/cart";

export default function BuyBox({ slug }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const wished = useWishlist().includes(slug);
  return (
    <div className="mt-6 flex gap-2">
      <div className="flex h-12 items-center border border-black/10 text-ink">
        <button type="button" aria-label="Decrease quantity" className="px-3" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
        <output aria-label="Quantity" className="w-6 text-center">{qty}</output>
        <button type="button" aria-label="Increase quantity" className="px-3" onClick={() => setQty(qty + 1)}>+</button>
      </div>
      <div className="flex-1 space-y-1 text-sm font-semibold text-white">
        <button type="button" onClick={() => { addToCart(slug, qty); setAdded(true); }} className="block h-12 w-full bg-primary">{added ? "Added to cart" : "Add to Cart"}</button>
        <button type="button" aria-pressed={wished} onClick={() => toggleWishlist(slug)} className="block h-11 w-full bg-secondary">{wished ? "♥ Added to wishlist" : "♡ Add to wishlist"}</button>
      </div>
    </div>
  );
}
