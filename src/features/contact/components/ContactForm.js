"use client";
import { useState } from "react";

const field = "w-full rounded border border-black/10 bg-soft px-4 py-3 text-sm";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4 max-md:gap-9 md:grid-cols-2">
      <label className="grid gap-2 text-sm">Name (required)<input required placeholder="Your name*" className={field} /></label>
      <label className="grid gap-2 text-sm">Email adress (required)<input required type="email" placeholder="Mail*" className={field} /></label>
      <label className="grid gap-2 text-sm">Phone (optional)<input type="tel" placeholder="Phone number*" className={field} /></label>
      <label className="grid gap-2 text-sm">Service (required)<select required defaultValue="" className={field}>
        <option value="" disabled>Select service*</option>
        {["Business Consulting", "Financial Services", "Energy Resources"].map((o) => <option key={o}>{o}</option>)}
      </select></label>
      <label className="grid gap-2 text-sm md:col-span-2">Your message<textarea required rows={5} placeholder="Type message*" className={field} /></label>
      <button className="justify-self-start rounded bg-primary px-8 py-3 text-xs font-semibold text-white max-md:mt-6 max-md:py-4">Send message</button>
      {sent && <p role="status" className="text-sm md:col-span-2">Sending is not set up yet, so your message was not sent.</p>}
    </form>
  );
}
