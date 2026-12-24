import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import PageTitle from "@/shared/components/ui/PageTitle";
import ContactForm from "./components/ContactForm";

export { default as DirectorForm } from "./components/DirectorForm";
export { default as HelpForm } from "./components/HelpForm";

const blocks = [
  ["Head office address:", ["Construction Chemicals Corporation", "CTS No.179, Fourth Floor, Kedar Empire Apartment Office No.2, Karve Rd, near Paud Phata, Erandwane, Pune, Maharashtra 411052"]],
  ["Call for help:", ["+91-7798997865", "+91-20-25450276"]],
  ["Mail for information:", ["ccc.pradeep@gmail.com"]],
];

export function ContactPage() {
  return (
    <main>
      <PageTitle title="Contact Us" />
      <div className="mx-auto grid max-w-content gap-10 px-4 py-20 max-md:gap-8 max-md:pt-12 md:grid-cols-[270px_1fr] md:max-lg:gap-6 lg:grid-cols-[370px_1fr]">
        <div className="relative overflow-hidden bg-teal p-10 text-white md:max-lg:px-5 max-md:py-14">
          <span aria-hidden="true" className="absolute -bottom-24 -right-24 size-96 rounded-full bg-white/10 shadow-[0_0_0_70px_rgba(255,255,255,0.08)]" />
          {blocks.map(([title, lines], i) => {
            const Icon = [FiMapPin, FiPhone, FiMail][i];
            return (
            <section key={title} className="relative mb-12 flex gap-4">
              <span className="grid size-12 shrink-0 max-md:size-14 md:max-lg:size-8 place-items-center rounded-full bg-teal"><Icon size={20} /></span>
              <div>
              <h2 className="mb-2 text-lg text-white">{title}</h2>
              {lines.map((l) => <p key={l} className="text-sm [overflow-wrap:anywhere]">{l}</p>)}
            </div>
              </section>
            );
          })}
        </div>
        <div>
          <p className="mb-6 text-sm font-semibold text-ink">For any inquiries relating to my Retail and Leadership Programs*</p>
          <ContactForm />
        </div>
      </div>
      <ul className="mx-auto grid max-w-content grid-cols-2 items-center gap-8 px-4 pb-20 max-md:gap-y-14 md:grid-cols-3 lg:grid-cols-6">
        {["Choksey-300x300-2", "fosroc-1-1-1", "mykl", "x-calibur_logo", "logo-normet-300x93-1", "sunanda"].map((n) => (
          <li key={n}><img src={`/images/partners/${n}.png`} alt={n.replace(/[-_](\d|logo).*/, "")} className="mx-auto max-h-16 w-auto" /></li>
        ))}
      </ul>
    </main>
  );
}
