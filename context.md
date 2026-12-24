# CONTEXT: Rebuild of cccpune.com

## 1. Goal
Rebuild the website of **Construction Chemicals Corporation** (Pune), a distributor and dealer of construction chemicals, as a pixel-perfect, responsive copy.
The original (WordPress + WooCommerce + Elementor, theme `asri`) is down.

**Stack (fixed):** Next.js (App Router), **JavaScript only**, Tailwind CSS, **feature-based architecture**.

## 2. Sources of truth
Capture repo: https://github.com/yogesh-123231/cccpune-capture (about 634 MB)
Reference snapshot: https://web.archive.org/web/20241003154735/https://cccpune.com/

| Path in `capture/` | What it holds | Use it for |
|---|---|---|
| `screenshots/` | 218 pages x desktop 1440 / tablet 768 / mobile 390 | Visual target |
| `styles/*.json` | Computed styles and boxes per element | Exact sizes, colors, spacing |
| `html-raw/` | Server HTML, all 299 pages | Text and data, counter values, menus |
| `html-rendered/` | DOM after JS, 218 pages | Structure |
| `assets/` | Images, CSS, JS, fonts | Copy what is used into `public/` |
| `pages.txt`, `pages-meta.json` | URLs and titles | Routes and SEO |
| `missing-media.txt` | Files the archive did not return | Known gaps |

**Snapshot mismatch:** `capture-wayback.js` defaults to snapshot `20251205002136`, and the homepage reports WordPress 6.9 (a late-2025 release). So the capture is probably not the 2024-10-03 version above. They have not been compared. Until the owner says otherwise, **the capture is the target**.

## 3. Known gaps
- **No screenshots for 81 pages:** 50 category, 14 brand, 7 tag pages, product list pages 2-4 and a few others. Raw HTML exists. Derive one listing design and reuse it.
- **Two themes mixed:** 79 pages are in an older theme (`structure`): 37 products, 30 categories, products list, clients, company and some posts. Rebuild their content in the new `asri` design.
- **Images:** only about 192 of 410 referenced originals are saved. Run `capture-media.js` again, then ask the owner for the rest. Use a labelled placeholder meanwhile.
- **Icons:** the flaticon CSS returned 404. Replace with close SVG equivalents.
- **Screenshots freeze motion:** counters show `1%`, `1k`, `1k`, `1`. Real values are **85%**, **12k**, **14k**, **62**.
- **Footer** is fixed-reveal and absent from the desktop home screenshot. Use the mobile screenshot, other pages and the HTML.
- **Map** is blank in screenshots. Use a Google Maps iframe.

## 4. Design tokens
| Token | Value |
|---|---|
| primary | `#072684` |
| teal (eyebrows, links) | `#058283` |
| secondary (orange) | `#ff6600` |
| ink (headings) | `#080808` |
| body text | `#666666` |
| topbar | `#323232` |
| soft surface | `#f8f8f8` |

- Fonts: **Inter** (headings, 700), **Rubik** (body, 16/26). Nunito, Poppins and Roboto appear in places; check the style JSON per element.
- Section title: 60/65 desktop on the intro heading, 38px on mobile. Sizes differ by section, so read the JSON.
- Content width: about 1170px.
- Theme breakpoints (max-width): 1199, 991, 767, 575.
- Signature shape: **slanted (skewed) edges** on the nav bar, buttons, hero label and testimonial images.

## 5. Global layout
- **Topbar:** tagline, social icons (Facebook, Twitter, LinkedIn, YouTube).
- **Header:** logo, call block (+91-779 899 7865, Mon-Sat 10:00 am to 06:00 PM), email (ccc.pradeep@gmail.com), Pune location with "View Direction".
- **Nav:** black slanted bar, blue active tab, search and cart. Sticky.
  - Home
  - About Us: Director, Awards
  - Products: Caulks & Adhesives, Cement Modifier, Floor Coating/Hardeners & Hygiene Coating, Integral Waterproofing Compound, Membranes, Waterproofing Coatings
  - Blogs
  - My Account
- **Mobile:** logo and hamburger.
- **Footer:** grey-to-blue gradient, logo, company text, phone +91-7798997865, landline +91-20-25450276, address (CTS No.179, Fourth Floor, Kedar Empire Apartment, Office No.2, Karve Rd, near Paud Phata, Erandwane, Pune 411052), socials, links (About us, Products, Awards, Contact us), "Copyright © 2022", credit to Coinage.in.

## 6. Home page, in order
1. Hero slider, 2 slides (originally Slider Revolution).
2. Help strip: phone "or" email.
3. "Since 20+ years" intro with logo and About link.
4. Achievement counters (4).
5. Authorised partners, logo carousel.
6. Outlined scrolling text marquee (product types).
7. Why choose us: 6-item accordion in 2 columns, then a closing paragraph.
8. Product range: product cards and "Load More".
9. Clients logo carousel.
10. Testimonial carousel.
11. Three numbered steps.
12. Blog block (post carousel is empty) and "Need any help!" form: name, email, phone, message.
13. Visit Us map.
14. Footer.

## 7. Pages and routes
Keep the original URL paths, with trailing slashes.

| Route | Count / note |
|---|---|
| `/` | Home |
| `/about-us/`, `/director/`, `/awards/`, `/company/`, `/clients/` | Company pages |
| `/contact-us/` (`/contact/`) | Form and contact card |
| `/products/`, `/products/page/[n]/` | 4 pages |
| `/product/[slug]/` | 165 |
| `/product-category/[...slug]/` | 50 URLs including pagination and nested |
| `/product-tag/[slug]/` | 7 (basement, roofs, tanks, etc.) |
| `/brand/[slug]/` | 14 brands, plus pagination |
| `/find-your-product/` | Pick work type, area, brand |
| `/portfolio/[slug]/` | 29 |
| `/portfolio-category/[slug]/`, `/completed-projects/`, `/ongoing-projects/` | Project lists |
| `/blog/`, `/category/blog/`, `/[post-slug]/` | Posts |
| `/faqs/`, `/careers/`, `/events/` | Likely theme demo content |
| `/cart/`, `/my-account/...` | WooCommerce pages |
| `/privacy-policy/`, `/cookie-policy/` | Legal |

**Product page:** title, breadcrumb, image, short description, quantity, Add to Cart, wishlist, category, share, tabs (Description, Brand, Reviews), related products. Descriptions often list application areas, consumption, packing and shelf life.

## 8. Architecture (feature-based)
```
src/
  app/                  # routes only: thin files that compose features
  features/
    home/               # components/ data/ index.js
    products/           # components/ data/ lib/ hooks/ index.js
    brands/
    projects/
    company/
    blog/
    contact/
    cart/
    account/
  shared/
    components/layout/  # Topbar, Header, Nav, Footer
    components/ui/      # Button, SectionHeading, Carousel, Accordion, Breadcrumb
    hooks/  lib/  config/   # site.js holds contacts and menu
public/images/
scripts/                # HTML to JSON extraction
```
Rules:
- `app/` imports from features and shared. Features import from shared, never the reverse.
- A feature is used only through its `index.js`. If two features need the same thing, move it to `shared`.
- Server components by default; `"use client"` only for interactivity.
- No hard-coded product content in components. Data comes from JSON.

## 9. Behaviour and data decisions (defaults)
| Topic | Default until the owner decides |
|---|---|
| Backend / CMS | None. Static JSON |
| Contact forms | UI and validation only; no sending |
| Cart, wishlist | Client-side state; no payment |
| Login / account | UI only |
| Search | Client-side over product names |

## 10. Questions for the owner
1. Target the capture, or the 2024 snapshot?
2. Where should form enquiries go?
3. Is cart/login needed, or an enquiry button?
4. Testimonials (names like "Julie Sweet", text mentioning "Asri"), careers, events and FAQs look like theme demo text. Keep or replace?
5. Is 62 team members, and are the other counters, still correct?
6. Which address is right? The map query says Garden View Apartment, Erandawane; the footer says Kedar Empire, Karve Rd.
7. Can you supply the missing product and project images?

## 11. Progress and remaining work
Claude updates this section at every checkpoint. It is the record of where the build stands.

**Last checkpoint:** 20 (24 Dec 2026)
**Next task:** see "Checkpoint 17", Open
**Target version:** the capture (change here if the owner decides otherwise)

| # | Task | Status |
|---|---|---|
| 1 | Project setup, theme tokens, site config | Done (no page design to check) |
| 2 | Data extraction and images | Partial (data extracted; missing images still to be fetched, see scripts/report.md) |
| 3 | Topbar, header, nav, mobile menu | Done (dropdowns and 768 unchecked) |
| 4 | Footer | Done, visually unchecked (desktop layout taken from style JSON) |
| 5 | Home sections 1-4 | Done, checked at 1440 and 390 (768 unchecked) |
| 6 | Home sections 5-9 | Done, checked at 1440 (768 and 390 unchecked) |
| 7 | Home sections 10-13 | Done, checked at 1440 (768 and 390 unchecked) |
| 8 | Product card, products list, pagination | Done, desktop only checked |
| 9 | Product detail | Done, checked at 1440 on one product (768 and 390 unchecked) |
| 10 | Category, tag, brand, find-your-product | Done, visually unchecked |
| 11 | About, director, awards, company | Partial (built, checked at 1440; see task 11 notes; 768 and 390 unchecked) |
| 12 | Clients, contact | Partial (built, loads at 1440, not yet matched to screenshots; 768 and 390 unchecked) |
| 13 | Project lists and detail | Partial (built, loads at 1440, not yet matched to screenshots; 768 and 390 unchecked) |
| 14 | Blog, FAQs, careers, events | Partial (built, loads at 1440, not yet matched to screenshots; 768 and 390 unchecked) |
| 15 | Cart, account, legal | Done (cart, wishlist, Quick view tested at 1440; account and legal pages visually unchecked) |
| 16 | QA at 1440 / 768 / 390 | Partial (links, overflow and script errors checked; pixel matching left) |

Status values: To do, Partial (say what is left), Done (say if visually unchecked).

**Decisions made:**
- Next.js 16, Tailwind CSS 4. Fonts via `next/font/local` with Fontsource Inter and Rubik (latin subset).
- Tailwind breakpoints: 576, 768, 992, 1200, 1400 px (min-width), matching the theme's max-width steps.
- Products menu links to `/products/` (the original links to `/shop/?sidebar-shop=left`).
**Known differences and open issues:**
- The captured Products menu has 11 categories (section 5 lists 6) and 10 brand links. All 11 categories are in `site.js`; brand links are still to add in task 3.
- Social links are `#` in the capture. The YouTube icon is labelled "Pinterest" there.
- Original spelling kept: "Reapirs", "Rehabitation".
- Demo leftovers in the captured home HTML: `tel:210-123-451`, `support@asri.com`. Also links to `/contact-us-03/` and `/about/`, which section 7 does not list.
- Task 2: run `node scripts/extract.mjs <capture folder>`. JSON is in each feature's `data/`; counts and gaps are in `scripts/report.md`. Product `price` is kept as captured (only 1 product has one).
- Task 2: project page text looks like theme demo content (for example "Rob’s Firm", "1,500 USD"). Ask the owner.
- Task 2: only product, listing, project and post pages are extracted. Home, company and other page text is taken when those pages are built. Menu images and logos are copied in tasks 3-7.
- Task 2: 28 project pages have a portfolio template (section 7 says 29). No publish dates found for the 5 posts.
- Owner decision: ignore missing media. Leave the picture space empty (`shared/components/ui/Picture.js`); files can be added later.
- Tasks 3-4: brand logos for fosroc, ascolite, stp-ltd and myk-laticrete are empty. The nav search icon links to `/find-your-product/` until search is built. Dropdown layout is assumed (no open-menu screenshot).
- Task 3: header checked at 1440 and 390. My Account has a dropdown arrow in the capture; its items are still to add (task 15).
- Task 5: slide time is 9 s (assumed, not taken from the Slider Revolution settings). Slider text is hidden below 768 px, as in the mobile screenshot. Counters use 85%, 12k, 14k, 62 (owner to confirm).
- Task 6: the captured home HTML has 4 products; "Load More" links to `/products/` as there is no backend. Card hover actions (Add to Cart, wishlist, Quick view) come with task 8. Carousel (3 s) and marquee (60 s) timings are assumed.
- Task 7: testimonials kept as captured (theme demo text; owner question 4). Photo-to-person pairing follows the order in the HTML. The step "More" links and theme icons are left out. The form validates but sends nothing and says so (owner question 2). The map uses the captured embed address (Garden View), which differs from the footer (owner question 6).
- Task 8: the old-theme list is rebuilt in the new design: 15 per page, list order kept. The capture says 65 results over 5 pages but holds only pages 1-4 (section 7 said 4 pages). 30 listed products have no captured product page: their cards have no link. Ask the owner about them.
- Task 8: cart is kept in the browser (`shared/lib/cart.js`). Wishlist and Quick view are still to do (task 15).
- Task 8: the list totals 66, one more than the original 65, because the captured pages were not all taken from the same list. Add to Cart is not yet tested.
- Task 9: 165 product pages built. Add to Cart with quantity tested (count updates). Image zoom is not built. The wishlist button does not save yet (task 15). Share links point to https://cccpune.com/.
- Task 10: listings use 9 per page and contain only products found on captured list pages, so totals are lower than the original where later pages were not captured. Linked groups with no captured page show "No products were found". Find-your-product is a simplified layout: the three work types are listed without the original open/close behaviour.
- Task 10: brand, category and tag listings live in features/products (brands.json moved there).
- Task 11: data comes from `node scripts/extract-company.mjs <capture folder>`. WhyChoose and Counters moved to `shared/components/ui`.
- Task 11, left to do: inner pages in the capture use a compact white header with a "Contact now" button, not the home header (this also affects tasks 8-10). Director page should show the name under the breadcrumb, without the "Director" title, and its own contact form (it reuses the home form). About icons and FAQ styling are simplified.
- Task 11: one award certificate photo is missing. Company page is old-theme: body text only, sidebar and brochure links left out. It gives a third address style and info@cccpune.com (owner question 6). FAQs on About are theme demo text.
- Tasks 12-14: run `node scripts/extract-pages.mjs <capture folder>` for project lists, FAQs, careers and events. Layouts are simplified, not pixel matched: do this in task 16.
- Task 12: clients body is empty in the capture, so the page reuses the home client logos. Contact service options are theme defaults ("Business Consulting" etc.). Forms send nothing. Contact map and icons are not built.
- Task 13: project images are missing, so spaces are empty. Project text is theme demo content. `/portfolio/` index has no page yet.
- Task 14: posts are lorem ipsum demo text with no images or dates. Blog sidebar is not built. Events are shown as six stacked days, not tabs.
- Task 15: forms send nothing. Privacy and cookie text is the theme's demo text naming "Asri" (ask the owner before going live). No wishlist page, matching section 7.
- Task 16 done: compact header on inner pages, director title fix, `/portfolio/` page, footer reveal only on screens at least 860px tall. A crawl from home reached 220 pages with no broken internal links. Eight page types had no horizontal overflow or script errors at 390, 768 and 1440. Screenshots reviewed at 390 and 1440, not 768.
- Task 16 left: compare each page type with the capture screenshots at all three widths; director contact form; About icons and FAQ style; layouts of tasks 11-14; contact map and icons; blog sidebar; event tabs; open dropdowns; image zoom; keyboard access, alt text, meta descriptions, Lighthouse.

**Checkpoint 14 (desktop and mobile pass):**
- Changed: contact card icons, circles and field labels; about, careers and FAQ spacing and styles; blog category sidebar; product image zoom; cart icon.
- Known differences: about and some inner pages are still shorter than the capture; product detail omits the old-theme sidebar; completed projects layout differs (images missing); blog lists the posts where the capture says "Nothing here"; FAQs and careers omit the theme's demo "Asri" call-to-action footer.
- Not verified: Lighthouse, full keyboard and alt text audit, dropdowns against a reference (no screenshot), pages without screenshots.

**Checkpoint 15:** motion from theme CSS (skew button hover and label slide, product card shadow and action slide-in, FAQ fade-up, reduced motion). Owner: use captured content as is, so /blog/ shows "Nothing here" and cart/lost-password footers use the Garden View address. Not replicated: theme "Asri" call-to-action footer on FAQs/careers; Slider Revolution text timings.

**Checkpoint 16 (animation audit, mega menu, footer, fonts):**
- Finding: the original theme has no scroll-reveal animation. `wow` appears only in `data-wow-delay=""` attributes with no animation class, so none was added. Its real motion is: footer reveal, menu slide-down tilt, button hover fills (`pxl-btn-effect9/15`), marquee, counters, carousels, Slider Revolution.
- Products mega menu rebuilt (`Nav.js`, `Mega`): full container width, "Select Brands" 3x4 logo grid (10 logos in original order, X-Calibur centred in row 4) and "Select Categories" two columns of 11 links (15px/600, grey #666), headings 14px with a faint divider, chevron rotates on hover, panel tilts down with `perspective(500px) rotateX(-20deg)` (theme `show-effect-slidedown`, CSS in `globals.css`). Four missing brand logos (Fosroc, Ascolite, STP, MYK Laticrete) copied from the capture into `public/images/brands/`. Checked at 1264px wide, scale 1.5, against the owner's screenshot.
- Nav text 16px/600; line-height 62px on home, 91px on inner pages; "Contact now" 15px/500 Rubik; About Us dropdown uses the same hover style.
- Footer reveal rebuilt like the theme (`FooterReveal.js`): from 1200px wide the footer is fixed behind the page and `#pxl-main` gets a bottom margin equal to the footer height; below 1200px it is static. It stays static if the footer is taller than the window.
- Fonts added: Poppins (marquee, 72px/97px), Nunito, Roboto (footer links) via Fontsource, as `--font-poppins`, `--font-nunito`, `--font-roboto`.
- Section paragraphs 17-18px / 27-30px; "Click here" 15px/700 #013399; "Load More" 14px; footer rows line-height 30.875px.
- Not done: the `style-diff` tool still reports differences that are mostly hidden mobile-menu items in the original (ignore those), Nunito/Lato/Montserrat text in the blog demo pages, blog body colour (#999), and some line-heights on inner pages. Slider Revolution text timings, About-page hover tuning, and a full check of all 31 page types at 768px are still open. Next task: run `cmp/style-diff.js` per page type and fix the remaining items.

**Checkpoint 17:**
- Added: cursor follower (`shared/components/layout/Cursor.js`, theme values, 992px and up), hero text entrance timings, the theme footer on FAQs and Careers (demo "Asri" text, as captured), blog sidebar links, blog post text colour.
- Fixed at 768px: counters 2x2; intro, about and director columns; single-column accordion below 992px; duplicate headings on Awards and Careers.
- Checked: 27 routes at 390, 768 and 1440 for load, overflow and script errors.
- Open: images and product pages missing from the capture; forms send nothing; demo text awaiting the owner; not every page is pixel matched; no Lighthouse or full keyboard and alt text audit.

**Checkpoint 18:**
- External images are recorded in `src/features/products/data/external-images.json` (see `IMAGES.md`). 81 slots, 1 filled (AquaArm WPU 1K-E, from a marketplace listing: owner to confirm permission). 80 still empty.
- Accessibility pass on 21 routes: image alt attributes and control names; added page headings and titles.
- Still open: the Checkpoint 17 list, apart from the alt text and control name check.

**Checkpoint 19:**
- Owner request: missing pictures should look good. `Picture.js` now draws a labelled pack placeholder for products ("Photo coming soon") and a soft frame for other empty images. A real file or an entry in `external-images.json` replaces it automatically.
- Photos were not taken from Google: they cannot be downloaded from the build workspace, and search results may be copyrighted or show the wrong product.
- Lighthouse (local, mobile preset): home 87/96/100/91, product page 92/96/100/100 (performance, accessibility, best practices, SEO), measured before enlarging the testimonial dots.
- Some product text has joined words ("Damp Coatis atwo"): it is like this in the capture and was kept.
- Owner: forms not sending is accepted for now.
- Still open: visual matching of company, project, clients and older listing pages; full keyboard test; demo text and addresses (owner).

**Checkpoint 20:**
- Owner decision: link external pictures directly.
- 5 of 81 linked (hotlinks, recorded with source page in `external-images.json`): AquaArm WPU 1K-E (L&T-SuFin); AquaArm TG, AquaArm Super Coat, AquaArm Proof IWP 10 (listed as "WP 10": confirm), ReArm SBR 45 (all from aajjo.com seller listings). Matched by name only; the pictures were not viewed.
- 76 still show the placeholder.

**Checkpoint 21**
- Matched the home header, sticky navigation, marquee, featured products, manual client carousel, testimonials, steps and map to the supplied references. Added shared accordion icons and inset the standard reveal footer. Partner rotation, listing cards and alternate footer retain their existing variants.

**Checkpoint 22**
- Partners and clients now share the manual snap carousel. The standard desktop footer reserves 91px for navigation and a 30px white gap, with normal flow below 1200px. The logged hydration issue reproduced only with extra browser-injected body attributes.

**Task 23 (approved; A and B done, C partly done, D waiting for a screenshot)**

A. Menus close after a click (`shared/components/layout/Nav.js`)
- Products mega menu and About Us dropdown (and My Account if it has items) close as soon as a link is chosen, including when the link is the current page.
- Cause: they open with CSS `group-hover` and `group-focus-within`; after a click the pointer is still over the item and the link keeps focus.
- They must reopen on the next hover or keyboard focus. Escape should close them. The mobile menu already closes on click.

B. Footer (`Footer.js`, `FooterReveal.js`)
- Remove the side margins: the footer is full width again.
- Assumption: the small white gap above it stays (owner to confirm).
- Remove the heart icon. New wording "Made with by" reads badly, so use "Made by Coinage.in" (owner to confirm). The wishlist heart on product cards stays.
- Recheck the reveal effect after the change.

C. Mobile (390) and tablet (768)
- Compare each page type with the capture screenshots and fix layout, spacing and type differences.
- Measured so far (page height, original / ours at 390): home 12497/11756, about 10691/8217, products 16542/10590, product 5582/5051, contact 3698/2911, director 4338/3779. Height alone does not prove an error.
- Seen: counters are 2x2 on home; the original stacks them in one column.
- Order: global header, menu and footer; home; about; director; contact; product detail; listings; the rest.

D. Large desktop (above 1440)
- No capture exists above 1440. At 1920 and 2560 there is no horizontal overflow; the first screen at 1920 keeps the 1170px content width.
- Owner to send a screenshot and screen size showing what looks wrong.

Rules
- Owner-requested changes (tasks 21-22) override the capture: home products, header icons, steps, testimonials, manual logo rows, marquee, map margins. Do not revert them.
- The laptop layout is approved: do not change it apart from A and B.
- Products list and other old-theme pages: the capture shows the old design, so keep the new design and make it responsive.
- Check at 360, 390, 768, 1024, 1440, 1920; checkpoint (context + zip) after each page group.

**Task 23 result**
- A done: dropdowns close on link click and Escape, reopen on next hover (checked for Products and About Us at 1512).
- B done: footer full width, small top gap kept, heart removed ("Made by Coinage.in"). Reveal active at 1512x790.
- C done for: home counters stacked on mobile; product tabs stacked below 640; spacing on contact, director, about; two-column footer, product detail, contact and director info at 768.
- Checked: 21 routes at 360, 390, 768, 1024, 1440, 1920 with no horizontal overflow, script errors or HTTP errors.
- C left: not compared screen by screen at 390/768: products list, category, brand, find-your-product, company, clients, awards, projects, blog, FAQs, careers, events, cart, account, legal. About award cards are shorter than the capture. Mobile menu styling not compared.
- D: waiting for the owner's screenshot and screen size.

**Task 23, second pass (phone)**
- New `shared/components/layout/MobileMenu.js`: folding submenus, search, cart, Contact now; closes on link tap. Not copied from the capture (no open-menu screenshot).
- Phone footer: centred socials, links in two columns. Company bullets are a list. Find-your-product heading spacing.
- Reviewed at 390 (top of each page): listings, brand, category, find-your-product, company, clients, awards, projects, blog, FAQs, careers, events, cart, account. No horizontal overflow or script errors on 18 routes at 360, 390, 768, 1440.
- Open: not tested on a real phone; listings stay one card per row; missing images show placeholders; FAQs/careers keep the "Asri" demo footer (owner); D waits for the owner's desktop screenshot.


**Mobile update (24 Dec 2026)**
- Full logo and 72px sticky header below the local xl breakpoint (1200px). Both hero slides show the full copy below 768px. Help phone stays together.
- TouchHover adds temporary touch feedback outside navigation. Social icons and project/award cards have touch-only highlights. The logo mark is now the favicon.
- Production build passed. Chrome checked both slides at 360, 390, 430, 768 and 1440, plus emulated touch hover, menu taps, logo carousel swipe, counters and FAQ fade-up styling. Physical phones remain untested.
