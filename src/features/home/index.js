import Link from "next/link";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import ProductCard from "@/shared/components/ui/ProductCard";
import LogoCarousel from "./components/LogoCarousel";
import Marquee from "./components/Marquee";
import WhyChoose from "@/shared/components/ui/WhyChoose";
import logos from "./data/logos.json";
import Testimonials from "./components/Testimonials";
import Steps from "./components/Steps";
import BlogAndVisit from "./components/BlogAndVisit";
import testimonials from "./data/testimonials.json";
import data from "./data/home.json";
import HeroSlider from "./components/HeroSlider";
import HelpStrip from "./components/HelpStrip";
import Intro from "./components/Intro";
import Counters from "@/shared/components/ui/Counters";

export default function HomePage({ products, helpForm }) {
  return (
    <main>
      <h1 className="sr-only">Construction Chemicals Corporation</h1>
      <HeroSlider slides={data.slides} />
      <HelpStrip />
      <Intro />
      <Counters items={data.counters} />
      <section className="px-4 py-10">
        <SectionHeading eyebrow="We are authorised partners of" title="Top Construction Chemical Manufacturers in India">
          We partner with leading brands such as Sunanda Speciality Coatings Pvt. Ltd., MYK Schomburg India (P) Ltd., STP Ltd. (Formerly Shalimar Tar Products), and MYK Laticrete to provide our customers with the latest, most innovative construction chemicals and systems.
        </SectionHeading>
        <LogoCarousel partners label="Partners" logos={logos.partners} />
      </section>
      <Marquee />
      <WhyChoose items={data.reasons} />
      <section className="px-4 py-20">
        <SectionHeading eyebrow="One Stop Solution for Construction Chemicals" title="Our Product Range" />
        <div className="mx-auto mt-10 grid max-w-content gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard home key={p.slug} product={p} />)}
        </div>
        <p className="mt-10 text-center"><Link href="/products/" className="inline-block rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white">Load More</Link></p>
      </section>
      <section className="py-10">
        <SectionHeading eyebrow="Our Clients" title="We Are Proud of" />
        <LogoCarousel label="Clients" logos={logos.clients} />
      </section>
      <Testimonials items={testimonials} />
      <Steps />
      <BlogAndVisit form={helpForm} />
    </main>
  );
}
export const aboutShared = { reasons: data.reasons, counters: data.counters };
