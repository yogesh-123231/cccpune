import { ProjectList } from "@/features/projects";

export const metadata = { title: "Ongoing Projects" };

export default function Page() {
  return <ProjectList kind="ongoing-projects" />;
}
