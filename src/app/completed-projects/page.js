import { ProjectList } from "@/features/projects";

export const metadata = { title: "Completed Projects" };

export default function Page() {
  return <ProjectList kind="completed-projects" />;
}
