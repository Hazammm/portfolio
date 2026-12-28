import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectExplorer } from "./ProjectExplorer";
import { projectGroups, projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-page py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="projects-title">Featured Projects</SectionHeading>
        <div className="mt-8" data-reveal>
          <ProjectExplorer groups={projectGroups} projects={projects} />
        </div>
      </div>
    </section>
  );
}
