import { ProductDetail, getProduct, productSlugs } from "@/features/products";

export const dynamicParams = false;
export const generateStaticParams = () => productSlugs.map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { product } = getProduct((await params).slug);
  return { title: `${product.title} – Construction Chemicals Corporation` };
}

export default async function Page({ params }) {
  return <ProductDetail {...getProduct((await params).slug)} />;
}
