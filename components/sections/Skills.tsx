import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { proficiencies, skillCategories } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-page-alt py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="skills-title" align="center">
          Technical Skills
        </SectionHeading>

        <div className="mx-auto mt-12 max-w-3xl" data-reveal>
          <h3 className="text-center text-xl font-semibold text-ink">Core Proficiencies</h3>
          <ul className="mt-8 grid gap-x-16 gap-y-5 md:grid-cols-2">
            {proficiencies.map((skill) => (
              <li key={skill.label}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium text-ink">{skill.label}</span>
                  <span className="font-semibold text-brand-strong tabular-nums">{skill.level}%</span>
                </div>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-surface dark:bg-line"
                  role="img"
                  aria-label={`${skill.label}: ${skill.level}%`}
                >
                  <div
                    className="usage-fill h-full rounded-full"
                    style={{ "--fill": `${skill.level}%`, backgroundColor: skill.color } as CSSProperties}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
            >
              <div className="card-lift h-full rounded-xl border border-line bg-surface p-6 shadow-sm">
                <h3 className="border-b border-slate-300 pb-3 text-[1.05rem] font-semibold text-ink dark:border-line">
                  {category.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      translate="no"
                      className="rounded-md border border-brand/20 bg-brand-soft px-2.5 py-1 text-[0.8125rem] text-brand"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
