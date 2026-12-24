"use client";
import { useState } from "react";

const field = "w-full bg-soft px-4 py-3 text-sm";

export default function DirectorForm() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid max-w-[660px] gap-x-8 gap-y-5 md:grid-cols-2">
      <div className="grid gap-5">
        <input required aria-label="Your Name" placeholder="Your Name" className={field} />
        <input required type="email" aria-label="Email Address" placeholder="Email Address" className={field} />
        <input type="tel" aria-label="Phone Number" placeholder="Phone Number" className={field} />
      </div>
      <div className="flex flex-col items-start gap-5">
        <textarea required rows={4} aria-label="Message" placeholder="Message..." className={field} />
        <button className="bg-primary px-8 py-3 text-xs font-semibold text-white">Send ›</button>
        {sent && <p role="status" className="text-sm">Sending is not set up yet, so your message was not sent.</p>}
      </div>
    </form>
  );
}
