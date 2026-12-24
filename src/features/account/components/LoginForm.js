"use client";
import Link from "next/link";
import { useState } from "react";

const field = "mt-1 mb-4 w-full rounded border border-black/10 px-4 py-3";

export default function LoginForm({ lost }) {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-lg border border-black/10 p-8">
      <h2 className="mb-5 text-2xl">{lost ? "Lost your password?" : "Login"}</h2>
      <label className="block">Username or email address *<input required className={field} /></label>
      {!lost && (
        <>
          <label className="block">Password *<input required type="password" className={field} /></label>
          <label className="mb-4 flex items-center gap-2"><input type="checkbox" /> Remember me</label>
        </>
      )}
      <button className="bg-primary px-8 py-3 text-xs font-semibold text-white">{lost ? "Reset password" : "Log in"}</button>
      {!lost && <Link href="/my-account/lost-password/" className="mt-4 block text-teal">Lost your password?</Link>}
      {sent && <p role="status" className="mt-4 text-sm">Accounts are not set up yet, so nothing was sent.</p>}
    </form>
  );
}
