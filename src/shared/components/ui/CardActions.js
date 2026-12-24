"use client";
import Link from "next/link";
import { useRef } from "react";
import { FiEye, FiHeart } from "react-icons/fi";
import { toggleWishlist, useWishlist } from "@/shared/lib/wishlist";
import AddToCart from "./AddToCart";
import Picture from "./Picture";

export function WishlistButton({ slug }) {
  const saved = useWishlist().includes(slug);
  return (
    <button type="button" aria-label="Wishlist" aria-pressed={saved} onClick={() => toggleWishlist(slug)}
      className={`grid size-9 place-items-center rounded-full border border-black/10 ${saved ? "bg-primary text-white" : "text-ink"}`}>
      <FiHeart />
    </button>
  );
}

export default function CardActions({ product, home }) {
  const dialog = useRef(null);
  return (
    <div className={home ? "card-actions absolute right-5 top-5 flex flex-col gap-2 [&>button]:size-10 [&>button]:border-0 [&>button]:bg-primary/45 [&>button]:text-white [&>button:hover]:bg-primary [&>button[data-touch-hover]]:bg-primary [&>button[aria-pressed=true]]:bg-primary" : "card-actions mt-4 flex items-center justify-center gap-2"}>
      <AddToCart icon={home} slug={product.slug} />
      <WishlistButton slug={product.slug} />
      <button type="button" aria-label="Quick view" onClick={() => dialog.current.showModal()} className="grid size-9 place-items-center rounded-full border border-black/10 text-ink"><FiEye /></button>
      <dialog ref={dialog} aria-label={product.title} className="m-auto w-[min(92vw,420px)] rounded-lg p-6 text-center backdrop:bg-black/60">
        <Picture src={product.image?.src} alt={product.title} className="aspect-square w-full" />
        <h3 className="mt-3 text-xl">{product.title}</h3>
        <p className="text-sm">{product.categoryNames.join(", ")}</p>
        {!product.noPage && <Link href={`/product/${product.slug}/`} className="mt-3 block text-teal">View details</Link>}
        <button type="button" onClick={() => dialog.current.close()} className="mt-3 text-sm underline">Close</button>
      </dialog>
    </div>
  );
}
