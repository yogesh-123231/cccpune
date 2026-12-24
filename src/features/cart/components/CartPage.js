"use client";
import { FiShoppingCart } from "react-icons/fi";
import Link from "next/link";
import PageTitle from "@/shared/components/ui/PageTitle";
import Picture from "@/shared/components/ui/Picture";
import { removeFromCart, useCart } from "@/shared/lib/cart";

export default function CartPage({ catalog }) {
  const cart = useCart();
  const slugs = [...new Set(cart)];
  return (
    <main>
      <PageTitle title="Cart" />
      <div className="mx-auto max-w-content px-4 py-16">
        {!slugs.length ? (
          <div className="text-center">
            <FiShoppingCart aria-hidden="true" size={72} className="mx-auto mb-6 text-black/20" />
        <p className="mb-5">Your cart is currently empty.</p>
            <Link href="/products/" className="inline-block rounded-full bg-primary px-6 py-3 text-xs font-semibold text-white">Return to shop</Link>
          </div>
        ) : (
          <ul>
            {slugs.map((slug) => (
              <li key={slug} className="flex items-center gap-4 border-b border-black/10 py-4">
                <Picture src={catalog[slug]?.image} alt="" className="size-20 bg-soft" />
                <span className="flex-1 font-bold text-ink">{catalog[slug]?.title ?? slug}</span>
                <span>× {cart.filter((s) => s === slug).length}</span>
                <button type="button" onClick={() => removeFromCart(slug)} className="text-sm underline">Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
