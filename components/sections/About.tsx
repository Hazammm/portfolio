import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "@/components/ui/Icons";
import {
  about,
  certifications,
  commitsThisYear,
  education,
  focusAreas,
  profile,
  projects,
  skillCategories,
} from "@/data/portfolio";

export function About() {
  const technologies = new Set(skillCategories.flatMap((category) => category.skills)).size;
  const quickStats = [
    { value: String(projects.length), label: "Projects Built" },
    { value: commitsThisYear, label: "Commits in 2026" },
    { value: "3.63", label: "GPA out of 4.0" },
    { value: String(technologies), label: "Technologies" },
  ];

  const connect = [
    { label: "LinkedIn", href: profile.linkedin, icon: <LinkedInIcon className="size-5 text-[#0a66c2] dark:text-[#4c9be8]" /> },
    { label: "GitHub", href: profile.github, icon: <GitHubIcon className="size-5 text-ink" /> },
    ...(profile.email
      ? [{ label: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon className="size-5 text-muted" /> }]
      : []),
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="bg-page py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="about-title">About Me</SectionHeading>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]">
          <div data-reveal>
            <div className="max-w-[46rem] space-y-5 text-lg leading-relaxed">
              {about.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-semibold text-ink">What I Like to Work On</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {focusAreas.map((area) => (
                <li key={area.title} className="card-lift rounded-xl border border-line bg-surface p-5 shadow-sm">
                  <h4 className="text-lg font-semibold text-brand">{area.title}</h4>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{area.description}</p>
                </li>
              ))}
            </ul>

            {education.length > 0 ? (
              <>
                <h3 className="mt-10 text-xl font-semibold text-ink">Education</h3>
                <ul className="mt-5 space-y-5">
                  {education.map((item) => (
                    <li key={item.degree} className="border-l-[3px] border-accent py-1 pl-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="text-[1.05rem] font-semibold text-ink">{item.degree}</p>
                        <p className="text-[0.95rem] font-medium whitespace-nowrap text-brand">{item.period}</p>
                      </div>
                      <p className="text-[0.95rem] text-muted">{item.school}</p>
                      {item.details?.length ? (
                        <p className="mt-1 text-[0.95rem] text-body">{item.details.join(" · ")}</p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            {certifications.length > 0 ? (
              <>
                <h3 className="mt-10 text-xl font-semibold text-ink">Certifications</h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="rounded-lg border border-l-[3px] border-line border-l-brand bg-surface px-4 py-3 shadow-sm"
                    >
                      <p className="leading-snug font-semibold text-ink">{cert.name}</p>
                      {cert.issuer ? <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p> : null}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          <aside className="space-y-6" data-reveal aria-label="Quick stats and links">
            <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-ink">Quick Stats</h3>
              <dl className="mt-5 grid grid-cols-2 gap-4">
                {quickStats.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse rounded-lg bg-surface-muted px-3 py-4 text-center">
                    <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                    <dd className="text-2xl font-bold text-brand tabular-nums">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-ink">Connect</h3>
              <ul className="mt-4 space-y-3">
                {connect.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex items-center gap-3 text-body transition-colors hover:text-brand"
                    >
                      {item.icon}
                      {item.label}
                    </a>
                  </li>
                ))}
                {profile.location ? (
                  <li className="flex items-center gap-3 text-body">
                    <MapPinIcon className="size-5 text-muted" />
                    {profile.location}
                  </li>
                ) : null}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
