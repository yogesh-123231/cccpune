"use client";
import Link from "next/link";
import { useState } from "react";
import { FiChevronDown, FiSearch, FiShoppingCart } from "react-icons/fi";

// Phone and tablet menu: submenus stay folded until asked for, and any chosen link closes the menu.
export default function MobileMenu({ items, path, close }) {
  const [expanded, setExpanded] = useState(null);
  const current = (href) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <div onClick={(e) => { if (e.target.closest("a")) close(); }}
      className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-black/10 px-4 pb-5 font-heading font-semibold text-ink">
      <ul>
        {items.map((item) => (
          <li key={item.href} className="border-b border-black/5">
            <div className="flex items-center justify-between">
              <Link href={item.href} aria-current={current(item.href) ? "page" : undefined} className={`flex-1 py-3.5 ${current(item.href) ? "text-primary" : ""}`}>{item.label}</Link>
              {item.children && (
                <button type="button" aria-label={`${item.label} submenu`} aria-expanded={expanded === item.label}
                  onClick={() => setExpanded(expanded === item.label ? null : item.label)} className="grid size-11 place-items-center text-primary">
                  <FiChevronDown className={`transition-transform motion-reduce:transition-none ${expanded === item.label ? "rotate-180" : ""}`} />
                </button>
              )}
            </div>
            {item.children && expanded === item.label && (
              <ul className="pb-2 pl-4 text-[15px] font-medium text-[#555]">
                {item.children.map((c) => <li key={c.href}><Link href={c.href} className="block py-2.5">{c.label}</Link></li>)}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-3">
        <Link href="/find-your-product/" aria-label="Search" className="grid size-11 place-items-center border border-black/10"><FiSearch /></Link>
        <Link href="/cart/" aria-label="Cart" className="grid size-11 place-items-center border border-black/10"><FiShoppingCart /></Link>
        <Link href="/contact-us/" className="grid flex-1 place-items-center bg-primary text-[15px] text-white">Contact now</Link>
      </div>
    </div>
  );
}
