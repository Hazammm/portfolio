import { ExternalIcon, GitHubIcon } from "@/components/ui/Icons";
import { formatMonth } from "@/lib/site";
import type { Project } from "@/data/portfolio";

function CardLink({ href, label, title, icon }: { href: string; label: string; title: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-medium text-brand hover:underline"
    >
      {icon}
      {label}
      <span className="sr-only">: {title}</span>
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const hasLinks = Boolean(project.repo || project.demo);

  return (
    <article className="card-lift flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
      <div aria-hidden="true" className="h-1.5 bg-linear-to-r from-[#007aff] to-[#00c7b6]" />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h4 className="text-xl font-semibold text-balance text-ink" translate="no">
            {project.title}
          </h4>
          {project.started ? (
            <span className="shrink-0 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium whitespace-nowrap text-brand">
              {formatMonth(project.started)}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-sm font-medium text-cyan">{project.label}</p>

        <p className="mt-4 leading-relaxed">{project.summary}</p>

        <ul className="mt-4 space-y-2 text-[0.95rem]">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag} translate="no" className="rounded-md bg-chip px-2 py-0.5 text-xs font-medium text-chip-ink">
                {tag}
              </li>
            ))}
          </ul>

          {hasLinks ? (
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {project.repo ? (
                <CardLink
                  href={project.repo}
                  label="View on GitHub"
                  title={project.title}
                  icon={<GitHubIcon className="size-[18px]" />}
                />
              ) : null}
              {project.demo ? (
                <CardLink
                  href={project.demo}
                  label="Live Demo"
                  title={project.title}
                  icon={<ExternalIcon className="size-[18px]" />}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
