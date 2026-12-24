import FooterAddress from "./FooterAddress";
import Link from "next/link";
import { FaHeart } from "react-icons/fa";
import { site } from "@/shared/config/site";
import Socials from "./Socials";

const links = [["About us", "/about-us/"], ["Products", "/products/"], ["Awards", "/awards/"], ["Contact us", "/contact-us/"]];

export default function Footer() {
  const rows = [
    ["Phone :", "+91-7798997865"],
    ["Email :", site.email],
    ["Landline:", site.landline.label],
    ["Address :", <FooterAddress address="CTS No.179, Fourth Floor, Kedar Empire Apartment Office No.2, Karve Rd, near Paud Phata, Erandwane, Pune, Maharashtra 411052" />],
  ];
  return (
    <footer data-standard-footer className="bg-white px-3 pt-6 md:px-6 xl:px-[39px] xl:pt-[30px]">
      <div className="bg-linear-to-b from-[#707070] from-60% to-primary text-white">
        <div className="flex flex-col px-[18px] pt-9 xl:min-h-[calc(100dvh_-_121px)] xl:pt-14">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <img src="/images/logo.png" alt={site.name} width={292} className="mb-8" />
              <p>{site.name} is a trusted distributor and dealer of high-quality construction chemicals in India. We partner with leading brands such as Sunanda Speciality Coatings Pvt. Ltd., MYK Schomburg India (P) Ltd., STP Ltd. (Formerly Shalimar Tar Products), and MYK Laticrete to provide our customers with the latest, most innovative construction chemicals and systems.</p>
            </div>
            <div className="text-[19px]">
              <h2 className="mb-8 text-center text-[32px] text-white">Contact Us</h2>
              {rows.map(([k, v]) => <p key={k} className="leading-[31px] [&+p]:mt-4"><strong>{k}</strong> {v}</p>)}
              <Socials className="mt-6 justify-end text-base" />
            </div>
          </div>
          <div className="grid grow gap-6 py-6 xl:grid-rows-2 xl:items-start xl:pt-12">
            <ul className="flex flex-wrap gap-x-10 gap-y-4">
              {links.map(([label, href]) => <li key={href} className="font-roboto"><Link href={href}>{label}</Link></li>)}
            </ul>
            <div className="flex flex-col items-center gap-2 text-center text-[15px] text-white/40 lg:flex-row lg:justify-between">
              <p>Copyright © 2022 {site.name}</p>
              <p>Made with <FaHeart className="inline text-secondary" /> by <strong className="text-white">Coinage.in</strong></p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
