import PortfolioStudy from "../PortfolioStudy";
import { studies } from "../studies";
import GtgStudy from "../GtgStudy";
import AlifStudy from "../AlifStudy";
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
  return { ...pageSeo(`/case-studies/${slug}`), title: `${project.title} | Techvelia Case Studies`, description: project.summary };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  if (slug === "alif-estates") return <AlifStudy />;
  if (slug === "gtg-learn") return <GtgStudy />;
  if (studies[slug]) return <PortfolioStudy project={project} />;
  const details = project.caseStudy;
  const facts = [
    ["Industry", project.category],
    ["Status", project.badge === "Ongoing" ? "Ongoing" : "Completed"],
    ["Client", details?.client],
    ["Timeline", details?.timeline],
    ["Techvelia's role", details?.role],
  ].filter(([, value]) => value);
  const sections = [
    { title: "Project goals", items: details?.goals },
    { title: "What Techvelia delivered", items: details?.scope },
    { title: "What the site includes", items: project.features },
    { title: "Technology and integrations", items: details?.technology },
  ];
  const screenshots = [
    { src: project.image, alt: project.imageAlt, width: project.screenshotWidth, height: project.screenshotHeight, caption: `${project.title} homepage` },
    ...(details?.screenshots || []),
  ];
  const heading = "mb-3 font-display text-2xl font-bold text-tv-heading";

  return (
    <>
      <PageHero eyebrow={project.category} title={project.title} description={project.summary}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Case Studies", href: "/case-studies" }, { label: project.title }]}>
        <a href={project.href} target="_blank" rel="noopener noreferrer" className="tv-btn-pill">
          Visit live website <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </PageHero>
      <article className="tv-container grid gap-10 py-14 md:py-20">
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5 rounded-2xl border border-tv-navy/10 bg-tv-surface p-6">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-medium text-tv-body">{label}</dt>
              <dd className="mt-1 font-display font-bold text-tv-heading">{value}</dd>
            </div>
          ))}
        </dl>

        {details?.challenge && <section>
          <h2 className={heading}>The challenge</h2>
          <p className="max-w-prose leading-relaxed text-tv-body">{details.challenge}</p>
        </section>}

        {sections.map(({ title, items }) => items?.length ? (
          <section key={title}>
            <h2 className={heading}>{title}</h2>
            <ul className="list-disc space-y-2 pl-5 leading-relaxed text-tv-body">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ) : null)}

        {details?.process?.length ? (
          <section>
            <h2 className={heading}>How we worked</h2>
            <ol className="grid gap-4 md:grid-cols-2">
              {details.process.map(({ title, description }) => (
                <li key={title} className="rounded-2xl border border-tv-navy/10 p-5">
                  <h3 className="mb-2 font-display font-bold text-tv-heading">{title}</h3>
                  <p className="leading-relaxed text-tv-body">{description}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {details?.outcomes?.length ? (
          <section>
            <h2 className={heading}>Verified outcomes</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {details.outcomes.map(({ metric, before, after, period, evidenceUrl }) => (
                <div key={metric} className="rounded-2xl border border-tv-navy/10 bg-tv-surface p-5">
                  <h3 className="font-display font-bold text-tv-heading">{metric}</h3>
                  <p className="mt-2 font-semibold text-tv-heading">{before} → {after}</p>
                  <p className="mt-1 text-sm text-tv-body">{period}</p>
                  {evidenceUrl && <a href={evidenceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold text-tv-blue">View evidence</a>}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {details?.clientQuote && (
          <figure className="rounded-2xl border border-tv-navy/10 bg-tv-surface p-6">
            <blockquote className="max-w-prose text-lg leading-relaxed text-tv-heading">{details.clientQuote.text}</blockquote>
            <figcaption className="mt-3 text-sm font-semibold text-tv-body">{details.clientQuote.attribution}</figcaption>
          </figure>
        )}

        <section className="grid gap-5">
          <h2 className={heading}>Website screenshots</h2>
          {screenshots.map((image) => (
            <figure key={image.src} className="overflow-hidden rounded-[26px] border border-tv-navy/10 bg-tv-surface shadow-card">
              <a href={image.src} target="_blank" rel="noopener noreferrer"
                aria-label={`Open full-size screenshot of ${image.caption} (opens in a new tab)`}>
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
                  sizes="(max-width: 768px) 92vw, 1150px" className="block h-auto w-full" />
              </a>
              <figcaption className="border-t border-tv-navy/10 px-5 py-3 text-sm text-tv-body">{image.caption}</figcaption>
            </figure>
          ))}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-tv-navy/10 pt-6">
          <Link href="/case-studies" className="font-semibold text-tv-blue">Back to all case studies</Link>
          <Link href="/contact" className="tv-btn-pill">Start a Project</Link>
        </div>
      </article>
    </>
  );
}
