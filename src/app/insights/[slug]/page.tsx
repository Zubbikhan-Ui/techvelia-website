import { pageSeo } from "@/lib/site-url";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { JsonLd } from "@/components/JsonLd";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/Icons";
import { ARTICLES } from "@/data/marketing";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Insight Not Found" };

  return {
    ...pageSeo(`/insights/${article.slug}`),
    title: article.title,
    description: article.desc,
    openGraph: {
      title: article.title,
      description: article.desc,
      type: "article",
      url: `https://www.techvelia.com/insights/${article.slug}`,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );
  const contactHref = `/contact?service=${encodeURIComponent(
    article.serviceOption
  )}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.desc,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Techvelia Marketing",
      url: "https://www.techvelia.com",
    },
    mainEntityOfPage: `https://www.techvelia.com/insights/${article.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />

      <PageHero
        eyebrow={article.badge}
        title={article.title}
        description={article.desc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.categoryBadge },
        ]}
      >
        <div className="flex flex-wrap items-center justify-center gap-5 text-[0.9rem] text-white/75">
          <span>By {article.author}</span>
          <span>·</span>
          <span>{article.topic}</span>
          <span>·</span>
          <span>{article.readTime}</span>
        </div>
      </PageHero>

      <article className="pt-16 pb-32 max-[960px]:pb-24 bg-white">
        <div className="tv-container max-w-[960px]">
          <ScrollReveal className="rounded-[28px] overflow-hidden shadow-float border border-tv-navy/8 mb-12">
            <Image
              src={article.image}
              alt={article.imageAlt}
              width={1100}
              height={825}
              priority
              sizes="(max-width: 960px) 100vw, 960px"
              className="w-full h-[420px] max-[640px]:h-[250px] object-cover"
            />
          </ScrollReveal>

          {/* Key Takeaways */}
          <ScrollReveal className="bg-tv-surface border border-tv-navy/8 rounded-[24px] p-8 mb-12">
            <h2 className="font-display text-[1.35rem] font-bold text-tv-heading mb-4">
              Key Takeaways
            </h2>
            <ul className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-3">
              {article.takeaways.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-[0.94rem] text-tv-heading bg-white px-4 py-3 rounded-xl border border-tv-navy/6"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    className="text-tv-blue mt-0.5 shrink-0"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Body Sections */}
          <div className="grid gap-10">
            {article.sections.map((sec) => (
              <ScrollReveal key={sec.heading}>
                <h2 className="font-display text-[1.75rem] font-bold text-tv-heading mb-4">
                  {sec.heading}
                </h2>
                <div className="grid gap-4 text-[1.04rem] leading-[1.82] text-tv-body">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Inline Action Box */}
          <ScrollReveal className="mt-14 bg-tv-navy text-white rounded-[26px] p-9 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-[540px]">
              <span className="text-[0.76rem] font-bold uppercase tracking-[0.18em] text-tv-blue-light">
                Want Us to Implement This?
              </span>
              <h3 className="font-display text-[1.6rem] font-bold mt-1.5 mb-2">
                Get a Free Audit Tailored to Your Brand
              </h3>
              <p className="text-white/75 text-[0.95rem]">
                Let our growth desk review your website and channels for{" "}
                <strong className="text-white">{article.serviceOption}</strong>{" "}
                and map your quickest ROI wins.
              </p>
            </div>
            <Link href={contactHref} className="tv-btn-pill">
              Book Free Growth Audit
              <span className="tv-btn-pill__icon">
                <ChevronRightIcon />
              </span>
            </Link>
          </ScrollReveal>

          {/* More Insights */}
          <div className="mt-16 pt-12 border-t border-tv-navy/8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-[1.45rem] font-bold text-tv-heading">
                More Growth Playbooks
              </h3>
              <Link
                href="/insights"
                className="font-display text-[0.86rem] font-bold text-tv-blue hover:underline underline-offset-4"
              >
                All Playbooks &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 max-[640px]:grid-cols-1 gap-6">
              {otherArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/insights/${other.slug}`}
                  className="group bg-tv-surface border border-tv-navy/8 rounded-[20px] p-6 hover:bg-white hover:shadow-card hover:border-tv-blue/30 transition-all"
                >
                  <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-tv-blue">
                    {other.categoryBadge} · {other.readTime}
                  </span>
                  <h4 className="font-display text-[1.15rem] font-bold text-tv-heading mt-2 mb-3 group-hover:text-tv-blue transition-colors">
                    {other.title}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 font-display text-[0.8rem] font-bold uppercase tracking-[0.1em] text-tv-heading group-hover:text-tv-blue">
                    Read Playbook <ArrowRightIcon size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
