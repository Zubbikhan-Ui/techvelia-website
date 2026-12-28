import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { PROJECTS } from "@/data/home-projects";
import { pageSeo } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  return { ...pageSeo(`/projects/${slug}`), title: `${project.title} | Techvelia Projects`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} description={project.summary}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {project.badge === "Ongoing" && <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white">Ongoing</span>}
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="tv-btn-pill">
            Visit live website <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </PageHero>
      <section className="tv-container grid gap-8 py-16">
        <div>
          <h2 className="mb-3 font-display text-2xl font-bold text-tv-heading">What the site includes</h2>
          <ul className="list-disc space-y-2 pl-5 leading-relaxed text-tv-body">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
        <figure className="overflow-hidden rounded-[26px] border border-tv-navy/10 bg-tv-surface shadow-card">
          <a href={project.image} target="_blank" rel="noopener noreferrer"
            aria-label={`Open full-size ${project.title} screenshot (opens in a new tab)`}>
            <Image src={project.image} alt={project.imageAlt} width={project.screenshotWidth} height={project.screenshotHeight}
              sizes="(max-width: 768px) 92vw, 1150px" className="block h-auto w-full" />
          </a>
          <figcaption className="border-t border-tv-navy/10 px-5 py-3 text-sm text-tv-body">
            {project.title} homepage screenshot
          </figcaption>
        </figure>
        <Link href="/projects" className="justify-self-start font-semibold text-tv-blue">Back to all projects</Link>
      </section>
    </>
  );
}
