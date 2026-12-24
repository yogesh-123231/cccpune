import { CartPage } from "@/features/cart";
import { catalog } from "@/features/products";

export const metadata = { title: "Cart" };

export default function Page() {
  return <CartPage catalog={catalog} />;
}
