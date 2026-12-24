import { ProjectDetail, projectSlugs, projectTitle } from "@/features/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projectSlugs.map((slug) => ({ slug }));
export const generateMetadata = async ({ params }) => ({ title: projectTitle((await params).slug) });

export default async function Page({ params }) {
  return <ProjectDetail slug={(await params).slug} />;
}
