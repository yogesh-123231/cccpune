import { ProjectList } from "@/features/projects";

export const dynamicParams = false;
export const generateStaticParams = () =>
  [["completed-projects"], ["completed-projects", "page", "2"], ["ongoing-projects"]].map((slug) => ({ slug }));

export default async function Page({ params }) {
  return <ProjectList kind={(await params).slug[0]} />;
}
