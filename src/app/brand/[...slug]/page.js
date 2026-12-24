import { ProductList, groupParams, getGroupPage } from "@/features/products";

export const dynamicParams = false;
export const generateStaticParams = () => groupParams("brand");

export async function generateMetadata({ params }) {
  return { title: `${getGroupPage("brand", (await params).slug).title} – Construction Chemicals Corporation` };
}

export default async function Page({ params }) {
  return <ProductList {...getGroupPage("brand", (await params).slug)} />;
}
