import Link from "next/link";

// Headings that differ from the breadcrumb label in the capture.
const headings = {
  Awards: "What Customers Say",
  FAQs: "Frequently Asked Questions",
  Careers: "Start Your Careers with Us!",
  Blog: "Blog Standard",
  "Privacy Policy": "Our Privacy Policy",
};
const breadcrumbOnly = ["About Us", "Contact Us", "Director"];

export default function PageTitle({ title, bare = false }) {
  const hideHeading = bare || breadcrumbOnly.includes(title);
  return (
    <header className="px-4 pt-12 text-center lg:pt-16">
      <nav aria-label="Breadcrumb" className="font-heading text-sm font-semibold text-ink">
        <Link href="/">Home</Link> <span aria-hidden="true" className="mx-2">/</span> <span aria-current="page" className="text-primary">{title}</span>
      </nav>
      {!hideHeading && <h1 className="mt-5 text-[38px] leading-tight lg:text-[48px]">{headings[title] ?? title}</h1>}
    </header>
  );
}
