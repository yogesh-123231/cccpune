const cat = (label, slug) => ({ label, href: `/product-category/${slug}/` });

export const site = {
  name: "Construction Chemicals Corporation",
  tagline: "We are Distributors & Dealers of High Quality Construction Chemicals.",
  phone: { label: "+91-779 899 7865", href: "tel:+917798997865" },
  landline: { label: "+91-20-25450276", href: "tel:+912025450276" },
  hours: "Mon-Sat 10:00 am to 06:00 PM",
  email: "ccc.pradeep@gmail.com",
  location: { label: "Pune, Maharashtra", directions: "https://goo.gl/maps/EDwndaMME5JLVkv36" },
  address:
    "CTS No.179, Fourth Floor, Kedar Empire Apartment, Office No.2, Karve Rd, near Paud Phata, Erandwane, Pune 411052",
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Twitter", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
  menu: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us/", children: [
      { label: "Director", href: "/director/" },
      { label: "Awards", href: "/awards/" },
    ] },
    { label: "Products", href: "/products/", children: [
      cat("Caulks & Adhesives", "caulks-adhesives"),
      cat("Cement Modifier", "cement-modifier"),
      cat("Floor Coating/ Hardeners & Hygiene Coating", "floor-coating-hardeners-hygiene-coating"),
      cat("Integral Waterproofing Compound", "integral-waterproofing-compound"),
      cat("Membranes", "membranes"),
      cat("Waterproofing Coatings", "waterproofing-coatings"),
      cat("Reapirs & Rehabitation-Grouts", "reapirs-rehabitation-grouts"),
      cat("Repairs & Rehabitation- Bond Agents", "repairs-rehabitation-bond-agents"),
      cat("Sealants", "sealants"),
      cat("Special Products", "special-products"),
      cat("Structural Engineering Products", "structural-engineering-products"),
    ] },
    { label: "Blogs", href: "/blog/" },
    { label: "My Account", href: "/my-account/edit-account/" },
  ],
};

const logos = { choksey: "png", "sunanda-speciality-coatings": "png", "myk-arment": "jpg", "headway-chemicals": "jpg", fosroc: "png", ascolite: "png", "stp-ltd": "png", normet: "png", "myk-laticrete": "png", "x-calibur": "png" };
// null logo = file not captured; the space stays empty until it is added
export const brandLinks = ["choksey", "sunanda-speciality-coatings", "myk-arment", "headway-chemicals", "fosroc", "ascolite", "stp-ltd", "normet", "myk-laticrete", "x-calibur"]
  .map((slug) => ({ slug, href: `/brand/${slug}/`, logo: logos[slug] ? `/images/brands/${slug}.${logos[slug]}` : null }));
