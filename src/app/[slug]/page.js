import { PostPage, postSlugs, postTitle } from "@/features/blog";

export const dynamicParams = false;
export const generateStaticParams = () => postSlugs.map((slug) => ({ slug }));
export const generateMetadata = async ({ params }) => ({ title: postTitle((await params).slug) });

export default async function Page({ params }) {
  return <PostPage slug={(await params).slug} />;
}
