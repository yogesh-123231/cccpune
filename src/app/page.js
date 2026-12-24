import HomePage from "@/features/home";
import { HelpForm } from "@/features/contact";
import { homeProducts } from "@/features/products";

export default function Page() {
  return <HomePage products={homeProducts} helpForm={<HelpForm />} />;
}
