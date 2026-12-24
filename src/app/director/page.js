import { DirectorPage } from "@/features/company";
import { DirectorForm } from "@/features/contact";

export const metadata = { title: "Director" };

export default function Page() {
  return <DirectorPage contactForm={<DirectorForm />} />;
}
