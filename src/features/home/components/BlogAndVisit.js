import Link from "next/link";

const map = "https://maps.google.com/maps?q=Construction%20Chemicals%20Corporation%20B%20-1%2C%202nd%20Floor%2C%20Garden%20View%20Apartment%2C%20Opp.%20Ozone%20Guest%20House%20Erandawane%20Gaoth%2C%20Pune%2C%20Maharashtra%20411004&t=m&z=10&output=embed&iwloc=near";

export default function BlogAndVisit({ form }) {
  return (
    <>
      <section className="mx-auto grid max-w-content items-start gap-8 px-4 py-10 lg:grid-cols-[1fr_474px] xl:px-0">
        <div>
          <p className="font-medium text-teal">Blog</p>
          <h2 className="mt-3 text-[38px] leading-tight lg:text-[60px]">Learn more from blog</h2>
          <p className="mt-3">From insights to action, the path to 360° value starts here.depend on the essential rightness of the advice.</p>
          <p className="mt-10 border-b border-black/10 py-4 text-sm">Want to read more insights of our activity? <Link href="/blog/" className="font-semibold text-teal underline">More Insights</Link></p>
        </div>
        {form}
      </section>
      <section className="px-4 pb-14 pt-20 lg:px-14">
        <h2 className="text-center text-[38px] lg:text-[60px]">Visit Us</h2>
        <iframe src={map} title="Map to Construction Chemicals Corporation" loading="lazy" className="mt-10 h-[450px] w-full border-0" />
      </section>
    </>
  );
}
