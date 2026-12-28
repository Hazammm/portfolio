import { navItems, visitCounterUrl } from "@/lib/site";
import { VisitCounter } from "@/components/ui/VisitCounter";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import type { Profile } from "@/data/portfolio";

export function Footer({ profile }: { profile: Profile }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300">
      <div className="shell py-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="#top" translate="no" className="text-2xl font-bold tracking-tight text-white">
            {profile.name}
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-slate-700/80 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-400">
            © {year} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition-colors hover:text-white"
            >
              <LinkedInIcon className="size-6" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition-colors hover:text-white"
            >
              <GitHubIcon className="size-6" />
            </a>
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-slate-400 transition-colors hover:text-white"
              >
                <MailIcon className="size-6" />
              </a>
            ) : null}
            <VisitCounter src={visitCounterUrl} />
          </div>
        </div>
      </div>
    </footer>
  );
}
