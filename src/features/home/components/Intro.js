import Link from "next/link";
import { site } from "@/shared/config/site";

export default function Intro() {
  return (
    <section className="mx-auto grid max-w-content items-center gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-[663px_1fr] lg:py-[120px] xl:px-0">
      <div>
        <p className="mb-4 font-heading text-xl font-semibold text-primary">Since 20+ years</p>
        <h2 className="text-[38px] leading-[38px] tracking-[-1.4px] lg:text-[60px] lg:leading-[65px]">Leading Distributors &amp; Dealers of High Quality Construction Chemicals</h2>
        <p className="mt-8 max-w-[640px] text-[17px] leading-[27px]">{site.name} is a trusted distributor and dealer of high-quality construction chemicals in India. We partner with leading brands such as Sunanda Speciality Coatings Pvt. Ltd., MYK Schomburg India (P) Ltd., STP Ltd. (Formerly Shalimar Tar Products), and MYK Laticrete to provide our customers with the latest, most innovative construction chemicals and systems.</p>
      </div>
      <div className="text-center">
        <img src="/images/logo.png" alt={site.name} className="mx-auto w-[290px]" />
        <p className="text-sm">Want to learn more About us? <Link href="/about-us/" className="text-[15px] font-bold text-[#013399] underline">Click here</Link></p>
      </div>
    </section>
  );
}
