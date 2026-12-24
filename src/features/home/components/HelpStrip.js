import { site } from "@/shared/config/site";

export default function HelpStrip() {
  return (
    <section className="border-b border-black/10">
      <div className="flex min-h-[60px] flex-col items-center justify-center gap-3 px-4 py-3 text-center text-ink md:flex-row md:gap-5">
        <p>Need help in selecting right products : <a href={site.phone.href} className="whitespace-nowrap font-semibold">{site.phone.label}</a></p>
        <span className="grid size-[34px] place-items-center rounded-full bg-teal text-white">or</span>
        <p>Mail us : <a href={`mailto:${site.email}`} className="font-semibold">{site.email}</a></p>
      </div>
    </section>
  );
}
