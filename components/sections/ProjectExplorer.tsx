"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "./ProjectCard";
import type { Project, ProjectGroup } from "@/data/portfolio";

type Filter = "all" | ProjectGroup;

/** The selected filter is kept in the URL (?projects=ml) so a filtered view can be shared. */
const FILTER_PARAM = "projects";

export function ProjectExplorer({
  groups,
  projects,
}: {
  groups: { id: ProjectGroup; title: string }[];
  projects: Project[];
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [announcement, setAnnouncement] = useState("");

  const byGroup = groups
    .map((group) => ({
      ...group,
      items: projects
        .filter((project) => project.group === group.id)
        .sort((a, b) => (b.started ?? "").localeCompare(a.started ?? "")),
    }))
    .filter((group) => group.items.length > 0);

  const options: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All", count: projects.length },
    ...byGroup.map((group) => ({ id: group.id, label: group.title, count: group.items.length })),
  ];

  // Restore a filter from a shared link.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get(FILTER_PARAM);
    const match = groups.find((group) => group.id === value);
    if (match) setFilter(match.id);
  }, [groups]);

  function choose(option: { id: Filter; label: string; count: number }) {
    setFilter(option.id);
    setAnnouncement(
      option.id === "all" ? `Showing all ${option.count} projects` : `Showing ${option.count} ${option.label} projects`,
    );
    const url = new URL(window.location.href);
    if (option.id === "all") url.searchParams.delete(FILTER_PARAM);
    else url.searchParams.set(FILTER_PARAM, option.id);
    window.history.replaceState(window.history.state, "", url);
  }

  const visible = filter === "all" ? byGroup : byGroup.filter((group) => group.id === filter);

  return (
    <div>
      <div role="group" aria-label="Filter projects by area" className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const selected = filter === option.id;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => choose(option)}
              className={`rounded-full border px-4 py-1.5 text-[0.95rem] font-medium transition-colors ${
                selected
                  ? "border-brand bg-brand text-white dark:text-[#0f172a]"
                  : "border-line bg-surface text-body hover:border-brand hover:text-brand"
              }`}
            >
              {option.label}
              <span className={`ml-1.5 text-sm tabular-nums ${selected ? "opacity-90" : "text-muted"}`}>
                ({option.count})
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="mt-12 space-y-14">
        {visible.map((group) => (
          <div key={group.id}>
            <h3 className="inline-block border-b-2 border-accent pb-2 text-2xl font-semibold text-ink">{group.title}</h3>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {group.items.map((project) => (
                <li key={project.title}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
