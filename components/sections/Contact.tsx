import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { profile } from "@/data/portfolio";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-page-alt py-20 sm:py-24">
      <div className="shell">
        <div data-reveal className="hero-gradient rounded-2xl px-6 py-12 text-white shadow-lg sm:px-12 sm:py-14">
          <h2 id="contact-title" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Let’s Work Together
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            Looking for a reliable AI engineer for your next project? Tell me what you’re building, and I’ll
            help turn it into a working AI product.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#0058c4] shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-white"
            >
              <LinkedInIcon className="size-5" />
              Message Me on LinkedIn
            </a>
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-2.5 font-semibold transition-colors hover:bg-white/10 focus-visible:outline-white"
              >
                <MailIcon className="size-5" />
                Email Me
              </a>
            ) : null}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-white px-6 py-2.5 font-semibold transition-colors hover:bg-white/10 focus-visible:outline-white"
            >
              <GitHubIcon className="size-5" />
              See My GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
