"use client";
import { useSyncExternalStore } from "react";

const KEY = "ccc-wishlist";
let memory = "[]";

const read = () => {
  try { return localStorage.getItem(KEY) ?? memory; } catch { return memory; }
};
const subscribe = (fn) => {
  window.addEventListener("wishlist", fn);
  return () => window.removeEventListener("wishlist", fn);
};

export function toggleWishlist(slug) {
  const list = JSON.parse(read());
  memory = JSON.stringify(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
  try { localStorage.setItem(KEY, memory); } catch {}
  window.dispatchEvent(new Event("wishlist"));
}

export const useWishlist = () => JSON.parse(useSyncExternalStore(subscribe, read, () => "[]"));
