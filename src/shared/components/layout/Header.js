"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { site } from "@/shared/config/site";
import LineIcon from "../ui/LineIcon";
import { FiSearch } from "react-icons/fi";
import Socials from "./Socials";

const Block = ({ title, note, href, icon }) => (
  <a href={href} className="flex items-center gap-3 whitespace-nowrap">
    <LineIcon name={icon} size={48} className="text-primary" />
    <div>
    <strong className="block font-heading text-[15px] font-semibold leading-[18px] text-ink">{title}</strong>
    <span className="text-sm text-[#4e4e4e]">{note}</span>
    </div>
  </a>
);

export default function Header() {
  if (usePathname() !== "/") return null; // inner pages use the compact bar in Nav
  return (
    <header className="hidden xl:block">
      <div className="h-[30px] bg-topbar text-white">
        <div className="mx-auto flex h-full max-w-content items-center justify-between">
          <p className="text-xs">{site.tagline}</p>
          <div className="mr-8 flex items-center gap-6">
            <Socials className="text-sm" />
            <Link href="/find-your-product/" aria-label="Search" className="border-r border-white/40 pr-6"><FiSearch size={20} /></Link>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-[101px] max-w-content items-center">
        <Link href="/" className="ml-[13px]"><img src="/images/logo.png" alt={site.name} className="w-[195px]" /></Link>
        <div className="ml-auto flex gap-14">
          <Block icon="phone" href={site.phone.href} title={`Call Us: ${site.phone.label}`} note="(Mon – Sat : Time – 10:00 am to 06:00 PM )" />
          <Block icon="chat" href={`mailto:${site.email}`} title="Mail us for help:" note={site.email} />
          <Block icon="pin" href={site.location.directions} title={site.location.label} note="View Direction" />
        </div>
      </div>
    </header>
  );
}
