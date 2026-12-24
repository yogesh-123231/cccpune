import { ProductList, groupParams, getGroupPage } from "@/features/products";

export const dynamicParams = false;
export const generateStaticParams = () => groupParams("product-category");

export async function generateMetadata({ params }) {
  return { title: `${getGroupPage("product-category", (await params).slug).title} – Construction Chemicals Corporation` };
}

export default async function Page({ params }) {
  return <ProductList {...getGroupPage("product-category", (await params).slug)} />;
}
