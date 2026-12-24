import { ProjectList } from "@/features/projects";

export const metadata = { title: "Portfolio" };

export default function Page() {
  return <ProjectList kind="all" />;
}
