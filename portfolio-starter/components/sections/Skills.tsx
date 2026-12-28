import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, skillCategories, usageBars } from "@/data/portfolio";

export function Skills() {
  const total = projects.length;
  const bars = usageBars.map((bar) => {
    const count = projects.filter((project) => project.tags.some((tag) => bar.match.includes(tag))).length;
    return { ...bar, count, percent: Math.round((count / total) * 100) };
  });

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-page-alt py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="skills-title" align="center">
          Technical Skills
        </SectionHeading>

        <div className="mx-auto mt-12 max-w-4xl" data-reveal>
          <h3 className="text-center text-xl font-semibold text-ink">Most Used in My Projects</h3>
          <p className="mt-2 text-center text-muted">How many of my {total} projects use each one</p>
          <ul className="mt-8 grid gap-x-16 gap-y-6 md:grid-cols-2">
            {bars.map((bar) => (
              <li key={bar.label}>
                <div className="flex items-baseline justify-between gap-4 text-[0.95rem]">
                  <span className="font-medium text-ink">{bar.label}</span>
                  <span className="font-semibold whitespace-nowrap text-brand-strong tabular-nums">
                    {bar.count} of {total}
                  </span>
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-surface dark:bg-line"
                  role="img"
                  aria-label={`${bar.label}: used in ${bar.count} of ${total} projects`}
                >
                  <div
                    className="usage-fill h-full rounded-full"
                    style={{ "--fill": `${bar.percent}%`, backgroundColor: bar.color } as CSSProperties}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal>
          {skillCategories.map((category) => (
            <div key={category.title} className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-7">
              <h3 className="border-b-2 border-accent pb-3 text-lg font-semibold text-ink">{category.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    translate="no"
                    className="rounded-lg border border-brand/20 bg-brand-soft px-3 py-1.5 text-[0.95rem] text-brand"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
