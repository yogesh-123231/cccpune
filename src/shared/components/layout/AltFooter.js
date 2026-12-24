"use client";
import Link from "next/link";
import { useState } from "react";

/* Theme call-to-action footer that the capture shows on FAQs and Careers (demo text, kept as captured). */
export default function AltFooter() {
  const [status, setStatus] = useState("");
  return (
    <footer className="bg-ink px-4 py-16 text-center text-white/70">
      <h2 className="text-[32px] text-white lg:text-[48px]">Ready to get started?</h2>
      <p className="mx-auto mt-4 max-w-[640px]">Join our community of 50,000+ companies of all sizes to make it easy to delight their customers and employees.</p>
      <Link href="/contact-us/" className="mt-8 inline-block bg-primary px-8 py-3 text-sm font-semibold text-white">Let’s Get Started</Link>
      <p className="mx-auto mt-14 max-w-[640px]">Stay ahead in a rapidly changing world. Subscribe to Asri Insights, our monthly look at the critical issues facing global businesses.</p>
      <form className="mx-auto mt-6 max-w-[480px]" onSubmit={(e) => { e.preventDefault(); setStatus("This form is not connected yet, so you were not subscribed."); }}>
        <div className="flex">
          <input type="email" required aria-label="Email" placeholder="Email" className="min-w-0 flex-1 bg-white px-4 py-3 text-ink" />
          <button type="submit" className="bg-primary px-6 text-sm font-semibold text-white">Subscribe</button>
        </div>
        <label className="mt-3 block text-sm"><input type="checkbox" required className="mr-2" />I have read the <Link href="/privacy-policy/" className="underline">Privacy Policy</Link> and agree to its terms.</label>
        <p role="status" className="mt-2 text-sm text-white">{status}</p>
      </form>
      <p className="mt-12 border-t border-white/10 pt-6 text-sm">Copyright © 2022 Asri Company. Made with ♥ by Case-Themes</p>
    </footer>
  );
}
