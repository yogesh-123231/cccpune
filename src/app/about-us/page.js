import { AboutPage } from "@/features/company";
import { aboutShared } from "@/features/home";

export const metadata = { title: "About Us" };

export default function Page() {
  return (
    <>
      <h1 className="sr-only">About Us</h1>
      <AboutPage reasons={aboutShared.reasons} counters={aboutShared.counters} />
    </>
  );
}
