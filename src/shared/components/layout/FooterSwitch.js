"use client";
import { usePathname } from "next/navigation";
import AltFooter from "./AltFooter";

const alt = ["/faqs", "/careers"];

export default function FooterSwitch({ children }) {
  const path = usePathname().replace(/\/$/, "");
  return alt.includes(path) ? <AltFooter /> : children;
}
