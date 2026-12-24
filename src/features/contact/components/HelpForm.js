"use client";
import { useState } from "react";

const field = "w-full border border-black/10 bg-white px-6 py-3 text-sm";

export default function HelpForm() {
  const [status, setStatus] = useState("");
  function submit(e) {
    e.preventDefault();
    setStatus("This form is not connected yet, so your message was not sent. Please call or email us.");
  }
  return (
    <div className="bg-soft px-6 py-14 lg:px-12">
      <h3 className="text-[28px]">Need any help!</h3>
      <p className="mt-3">Get the right service, determine what you need contact us for the most suitable services.</p>
      <form onSubmit={submit} onChange={() => setStatus("")} className="mt-8 space-y-7">
        <input name="name" required aria-label="Your Name" placeholder="Your Name" className={field} />
        <input name="email" type="email" required aria-label="Your Email" placeholder="Your Email" className={field} />
        <input name="phone" type="tel" required pattern="[0-9+ \-]{7,15}" aria-label="Phone Number" placeholder="Phone Number" className={field} />
        <textarea name="message" rows={5} aria-label="Message" placeholder="Message..." className={field} />
        <button type="submit" className="relative px-8 py-2.5 text-sm font-semibold text-white">
          <span className="absolute inset-0 -skew-x-20 bg-primary" /><span className="relative">Send Now</span>
        </button>
        <p role="status" className="text-sm text-ink">{status}</p>
      </form>
    </div>
  );
}
