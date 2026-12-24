"use client";
import { usePathname } from "next/navigation";

const garden = "B-1, 2nd Floor, Garden View Apt., Erandawane Gaothan, opp. Ozone Guests House, Uday Society, Erandwane, Pune, Maharashtra 411004";

// The captured cart and lost-password pages show a different address.
export default function FooterAddress({ address }) {
  return /^\/(cart|my-account\/lost-password)/.test(usePathname()) ? garden : address;
}
