"use client";
import { useSyncExternalStore } from "react";

const KEY = "ccc-cart";
let memory = "[]";

const read = () => {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
const subscribe = (fn) => {
  window.addEventListener("cart", fn);
  window.addEventListener("storage", fn);
  return () => { window.removeEventListener("cart", fn); window.removeEventListener("storage", fn); };
};

export function addToCart(slug, quantity = 1) {
  memory = JSON.stringify([...JSON.parse(read()), ...Array(quantity).fill(slug)]);
  try { localStorage.setItem(KEY, memory); } catch {}
  window.dispatchEvent(new Event("cart"));
}

export const useCart = () => JSON.parse(useSyncExternalStore(subscribe, read, () => "[]"));

export function removeFromCart(slug) {
  memory = JSON.stringify(JSON.parse(read()).filter((s) => s !== slug));
  try { localStorage.setItem(KEY, memory); } catch {}
  window.dispatchEvent(new Event("cart"));
}
