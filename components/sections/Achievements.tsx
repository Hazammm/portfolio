import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="bg-page py-20 sm:py-24">
      <div className="shell">
        <SectionHeading id="achievements-title">Achievements &amp; Recognition</SectionHeading>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
            >
              <div className="card-lift h-full rounded-xl border border-l-4 border-line border-l-accent bg-surface p-6 shadow-sm">
                <h3 className="text-lg leading-snug font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.detail}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-[0.95rem] font-medium text-brand hover:underline"
                  >
                    See the Project<span className="sr-only">: {item.title}</span>
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
