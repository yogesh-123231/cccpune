"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FiChevronDown, FiSearch, FiShoppingCart } from "react-icons/fi";
import { site, brandLinks } from "@/shared/config/site";
import Picture from "../ui/Picture";
import { useCart } from "@/shared/lib/cart";

const active = (path, href) => (href === "/" ? path === "/" : path.startsWith(href));

function Mega({ children }) {
  return (
    <div className="mega-panel invisible absolute left-0 top-full z-50 w-full bg-white py-5 text-ink opacity-0 shadow-lg group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <div className="grid grid-cols-2">
        <div>
          <h4 className="border-b border-black/5 py-3 pl-3.5 text-center font-heading text-sm font-bold">Select Brands</h4>
          <div className="grid grid-cols-3 items-center gap-x-3 gap-y-5 px-3 py-5">
            {brandLinks.map((b, i) => (
              <Link key={b.slug} href={b.href} aria-label={b.slug} className={`flex h-[84px] items-center justify-center px-2 ${i === 9 ? "col-start-2" : ""}`}>
                {b.logo && <Picture src={b.logo} alt={b.slug} className="max-h-full w-full object-contain" />}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="border-b border-black/5 py-3 pl-3.5 text-center font-heading text-sm font-bold">Select Categories</h4>
          <ul className="grid grid-cols-2 gap-x-6 px-6 py-3 font-heading text-[15px] font-semibold text-[#666]">
            {children.map((c) => (
              <li key={c.href}><Link href={c.href} className="block py-[12px] leading-6 hover:text-primary">{c.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const count = useCart().length;
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const header = document.querySelector("#pxl-main > header");
    if (!header) return;
    const observer = new IntersectionObserver(([entry]) => {
      setCompact(entry.boundingClientRect.bottom <= 0);
    }, { threshold: 0.001 });
    observer.observe(header);
    return () => observer.disconnect();
  }, [path]);
  const light = path !== "/" || compact;

  return (
    <>
      <nav className={`sticky top-0 z-50 hidden font-heading font-semibold xl:block ${path !== "/" ? "h-[91px] bg-white" : "h-[62px]"}`}>
        <div className={`relative mx-auto flex h-full items-center ${path === "/" && compact ? "h-[91px]! bg-white px-7 shadow-md" : light ? "px-7" : "max-w-content"}`}>
          {light
            ? <Link href="/" className="mr-auto"><img src="/images/logo.png" alt={site.name} className="w-[150px]" /></Link>
            : <div className="absolute inset-0 -skew-x-12 bg-ink" />}
          <ul className={`flex ${light ? "mx-auto text-base text-[#1b1b1b]" : "text-base text-white"}`}>
            {site.menu.map((item) => (
              <li key={item.href} className={`group ${item.label === "Products" ? "static" : "relative"}`}>
                <Link href={item.href} className={`relative flex ${light ? "h-[91px] leading-[91px]" : "h-[62px] leading-[62px]"} items-center gap-1.5 ${light ? "px-3" : "px-[25px] first:min-w-[140px]"}`}>
                  {!light && active(path, item.href) && <span className="absolute inset-0 -skew-x-12 border-r-[14px] border-white bg-primary" />}
                  <span className={`relative pl-2 ${path === "/" && light ? "decoration-teal" : ""} ${light && active(path, item.href) ? "text-primary underline underline-offset-8" : ""}`}>{item.label}</span>
                  {item.children && <FiChevronDown className="relative text-primary transition-transform duration-300 group-hover:-rotate-180" />}
                </Link>
                {item.children && item.label === "Products" && <Mega>{item.children}</Mega>}
                {item.children && item.label !== "Products" && (
                  <div className="sub-panel invisible absolute left-0 top-full w-56 bg-white py-2 text-ink opacity-0 shadow-lg group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} className="block px-5 py-2 text-[15px] font-semibold text-[#666] hover:text-primary">{c.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className={`relative ml-auto flex items-center gap-6 ${light ? "text-ink" : "mr-10 text-white"}`}>
            {!(path === "/" && compact) && <Link href="/find-your-product/" aria-label="Search" className="border-r border-white/30 pr-6"><FiSearch /></Link>}
            <Link href="/cart/" aria-label="Cart" className="relative">
              <FiShoppingCart size={20} />
              <span className="absolute -right-3 -top-3 grid size-5 place-items-center rounded-full bg-primary text-xs text-white">{count}</span>
            </Link>
            {light && <Link href="/contact-us/" className="bg-primary px-7 py-[3px] font-body text-[15px] font-medium leading-[34px] text-white">Contact now</Link>}
          </div>
        </div>
      </nav>

      <div className="sticky top-0 z-50 bg-white shadow-md xl:hidden">
        <div className="flex h-20 items-center justify-between px-4">
          <Link href="/" aria-label={site.name} className="size-8 overflow-hidden">
            <img src="/images/logo-mark.png" alt="" className="size-8 object-contain" />
          </Link>
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex flex-col items-center gap-2 p-2">
            <span className="h-0.5 w-6 bg-ink" /><span className="h-0.5 w-8 bg-ink" /><span className="h-0.5 w-6 bg-ink" />
          </button>
        </div>
        {open && (
          <ul onClick={() => setOpen(false)} className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t px-4 py-2 font-heading font-semibold text-ink">
            {site.menu.map((item) => (
              <li key={item.href} className="py-2">
                <Link href={item.href}>{item.label}</Link>
                {item.children && (
                  <ul className="pl-4 font-normal">
                    {item.children.map((c) => <li key={c.href} className="py-1"><Link href={c.href}>{c.label}</Link></li>)}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
