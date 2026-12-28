import Image from "next/image";
import Link from "next/link";
import { HOME_PROJECTS } from "@/data/home-projects";
import { ChevronRightIcon } from "./Icons";

const projects = [...HOME_PROJECTS].sort((a, b) => Number(Boolean(b.screenshot)) - Number(Boolean(a.screenshot)));

export function PortfolioSection() {
  return (
    <section id="case-studies" aria-labelledby="home-work-title" className="bg-white py-20 max-[640px]:py-14">
      <div className="tv-container-wide">
        <h2 id="home-work-title" className="mb-9 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-[-0.02em] text-tv-heading">
          Selected Work
        </h2>

        <div className="grid grid-cols-1 gap-5 min-[640px]:grid-cols-2 min-[960px]:grid-cols-3">
          {projects.map((project) => (
            <article key={project.url} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-tv-navy/10 bg-white shadow-card">
              {project.screenshot && (
                <div className="overflow-hidden border-b border-tv-navy/8 bg-tv-surface">
                  <Image src={project.screenshot} alt={`${project.name} website screenshot`}
                    width={1366} height={850} sizes="(max-width: 639px) 92vw, (max-width: 959px) 46vw, 31vw"
                    className="aspect-[1366/850] w-full object-cover object-top" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-2 p-5">
                {(project.category || project.ongoing) && (
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-tv-blue">
                    {project.category && <span>{project.category}</span>}
                    {project.ongoing && <span className="rounded-full bg-tv-blue-soft px-2.5 py-1">Ongoing</span>}
                  </div>
                )}
                <h3 className="font-display text-xl font-bold text-tv-heading">{project.name}</h3>
                {project.summary && <p className="text-sm leading-relaxed text-tv-body">{project.summary}</p>}
                <a href={project.url} aria-label={`Visit ${project.name} website`}
                  className="mt-auto inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-tv-blue">
                  Visit website <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/case-studies" className="tv-btn-pill">
            Explore case studies
            <span className="tv-btn-pill__icon"><ChevronRightIcon /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
