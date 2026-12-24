import { ProductList, getProductPage } from "@/features/products";

export const metadata = { title: "Products – Construction Chemicals Corporation" };

export default function Page() {
  return <ProductList {...getProductPage(1)} />;
}
