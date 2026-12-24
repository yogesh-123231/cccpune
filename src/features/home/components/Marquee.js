const items = ["Water Proofing Chemicals", "Epoxy Flooring", "Anti-Corrosive Coatings", "Admixtures", "Road Marking Paints", "Concrete / Plaster Repair Products", "Membranes", "Grouts", "Floor Hardener"];

export default function Marquee() {
  return (
    <div className="overflow-hidden py-6">
      <div className="flex w-max animate-[marquee_120s_linear_infinite] motion-reduce:animate-none">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="mx-5 whitespace-nowrap border-y border-black/10 font-poppins text-[40px] font-semibold leading-[97px] text-black even:text-transparent even:[-webkit-text-stroke:1px_#c4c4c4] even:hover:text-black even:touch:text-black even:touch:[-webkit-text-stroke:0] even:hover:[-webkit-text-stroke:0] lg:text-[72px]">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
