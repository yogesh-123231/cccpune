import { ProductList, getProductPage, productPageCount } from "@/features/products";

export const dynamicParams = false;
export const generateStaticParams = () =>
  Array.from({ length: productPageCount - 1 }, (_, i) => ({ page: String(i + 2) }));

export default async function Page({ params }) {
  const { page } = await params;
  return <ProductList {...getProductPage(Number(page))} />;
}
