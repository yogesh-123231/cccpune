export default function SectionHeading({ eyebrow, title, children, size = "lg:text-[60px] lg:leading-[65px]" }) {
  return (
    <div className="mx-auto max-w-[850px] text-center">
      <p className="font-medium text-teal">{eyebrow}</p>
      <h2 className={`mt-3 text-[32px] leading-[1.15] ${size}`}>{title}</h2>
      {children && <p className="mt-6 text-[17px] leading-[27px] lg:text-[18px] lg:leading-[30px]">{children}</p>}
    </div>
  );
}
