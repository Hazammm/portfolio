import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-page-alt py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="experience-title">Experience</SectionHeading>

        <ol className="relative mt-12 space-y-10 before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-0.5 before:bg-brand/35">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="relative pl-10 sm:pl-16" data-reveal>
              <span
                aria-hidden="true"
                className="absolute top-7 left-0 size-6 rounded-full border-[5px] border-page-alt bg-brand"
              />
              <article className="card-lift rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-ink">{item.company}</h3>
                    <p className="mt-1 text-[1.05rem] font-medium text-brand">{item.role}</p>
                    {item.location ? <p className="text-sm text-muted">{item.location}</p> : null}
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-sm font-medium text-accent-ink">
                      {item.period}
                    </span>
                    {item.type ? (
                      <span
                        className={`text-xs font-semibold tracking-wider uppercase ${
                          item.type === "Volunteer" ? "text-muted" : "text-brand"
                        }`}
                      >
                        {item.type}
                      </span>
                    ) : null}
                  </div>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {item.skills?.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
                    {item.skills.map((skill) => (
                      <li key={skill} className="rounded-md bg-chip px-2 py-0.5 text-xs font-medium text-chip-ink">
                        {skill}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
