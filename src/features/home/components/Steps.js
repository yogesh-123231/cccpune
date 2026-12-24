
import Link from "next/link";
import LineIcon from "@/shared/components/ui/LineIcon";

const steps = [
  ["Research about the procedure.", "Come to Us to do the best work, with the best teams."],
  ["Contact Us to get the free Consultation.", "We are taking diversity to new heights to solve your business problems."],
  ["Get Your budget to get started!", "Discover how customer service can contribute to business growth, customer loyalty and trust."],
];

export default function Steps() {
  return (
    <ol className="mx-auto grid max-w-content gap-8 px-4 py-20 md:grid-cols-3 xl:px-0">
      {steps.map(([title, text], i) => (
        <li key={title} className="group flex flex-col">
          <div className="flex items-center gap-4 pl-3">
            <span className="relative grid h-[82px] w-[85px] shrink-0 -skew-x-6 place-items-center bg-primary">
              <LineIcon name={["research", "support", "chart"][i]} className="skew-x-6 text-white" />
              <span className="absolute -left-2 -top-5 grid size-10 skew-x-6 place-items-center rounded-full bg-ink text-sm font-bold text-white">0{i + 1}.</span>
            </span>
            <h3 className="text-lg leading-7 lg:text-xl">{title}</h3>
          </div>
          <div className="relative mt-5 min-h-[150px] grow bg-soft p-6 pb-12">
            <p>{text}</p>
            <Link href="/contact-us/" className="absolute bottom-2 right-5 flex items-center gap-5 p-2 text-primary">
              <span className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-touch:opacity-100 [@media(hover:none)]:opacity-60 motion-safe:[@media(hover:none)]:transition-opacity">More</span>
              <span aria-hidden="true" className="border-y-[7px] border-l-[12px] border-y-transparent" />
            </Link>
          </div>
        </li>
      ))}
    </ol>
  );
}
