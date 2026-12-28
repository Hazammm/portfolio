import Image from "next/image";
import headshot from "@/assets/headshot.jpg";
import { Typewriter } from "@/components/ui/Typewriter";
import { DownloadIcon } from "@/components/ui/Icons";
import { commitsThisYear, profile, projects, skillCategories } from "@/data/portfolio";

export function Hero() {
  const technologies = new Set(skillCategories.flatMap((category) => category.skills)).size;
  const aiProjects = projects.filter((project) => project.group !== "software").length;

  const stats = [
    { value: String(projects.length), label: "Projects" },
    { value: commitsThisYear, label: "Commits in 2026" },
    { value: String(technologies), label: "Technologies" },
    { value: String(aiProjects), label: "AI projects" },
  ];

  return (
    <section id="top" aria-label="Introduction" className="hero-gradient text-white">
      <div className="shell grid items-center gap-12 pt-14 pb-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl" translate="no">
            {profile.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold sm:text-3xl">
            <Typewriter words={profile.roles} />
          </p>
          <p className="mt-6 text-lg leading-relaxed font-light sm:text-xl">{profile.headline}</p>

          <blockquote className="mt-8 rounded-r-lg border-l-4 border-white/70 bg-white/10 px-5 py-4 text-lg leading-relaxed italic">
            “{profile.quote}”
          </blockquote>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-[#0058c4] shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-white"
            >
              View Projects
            </a>
            {profile.resumeUrl ? (
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-2.5 font-semibold transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                <DownloadIcon className="size-4" />
                Download CV
              </a>
            ) : (
              <a
                href="#contact"
                className="rounded-lg border-2 border-white px-6 py-2.5 font-semibold transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                Contact Me
              </a>
            )}
          </div>
        </div>

        <div className="justify-self-center lg:justify-self-end">
          <Image
            src={headshot}
            alt={`Portrait of ${profile.name}`}
            preload
            placeholder="blur"
            sizes="(min-width: 640px) 256px, 224px"
            className="size-56 rounded-full border-4 border-white/90 object-cover shadow-2xl shadow-black/25 sm:size-64"
          />
        </div>
      </div>

      <div className="shell">
        <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-white/20 pt-8 pb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs font-medium tracking-wider text-blue-100 uppercase">{stat.label}</dt>
              <dd className="text-3xl font-bold tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
