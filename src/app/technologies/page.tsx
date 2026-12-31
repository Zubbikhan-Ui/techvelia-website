import Link from "next/link";
import { TechnologiesSection } from "@/components/TechnologiesSection";
import { technologyServices } from "@/data/technologies";
import { pageSeo } from "@/lib/site-url";

export const metadata = {
  ...pageSeo("/technologies"),
  title: "Techvelia Technologies | Business Software & SaaS",
  description:
    "Explore POS, hospitality, ERP, queues, bookings, cloud platforms, business automation, AI and custom software from Techvelia Technologies.",
};

const industries = [
  "Restaurants, cafés and food businesses",
  "Hotels and hospitality providers",
  "Retail stores and supermarkets",
  "Healthcare and appointment-based practices",
  "Salons, spas and wellness businesses",
  "Schools and training centres",
  "Professional services",
  "Warehousing and distribution",
  "Multi-branch enterprises",
  "Startups and growing businesses",
];

export default function TechnologiesPage() {
  return (
    <>
      <TechnologiesSection standalone />
      <section id="solutions" className="tv-container scroll-mt-24 py-20">
        <div className="tv-eyebrow">Our core solutions</div>
        <h2 className="font-display text-4xl font-bold tracking-tight text-tv-heading md:text-5xl">
          What do you need to manage?
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {technologyServices.map(({ id, title, summary, features }) => (
            <article
              key={id}
              id={id}
              className="flex scroll-mt-28 flex-col rounded-3xl border border-tv-navy/10 p-7 target:border-tv-blue target:bg-tv-blue-soft"
            >
              <h3 className="font-display text-2xl font-bold leading-tight text-tv-heading">
                {title}
              </h3>
              <p className="mt-3">{summary}</p>
              <ul className="my-6 list-disc space-y-2 border-t border-tv-navy/10 pt-5 pl-5 text-[0.95rem] marker:text-tv-blue">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link
                className="mt-auto font-bold text-tv-blue hover:underline"
                aria-label={`Enquire about ${title}`}
                href={`/contact?service=${encodeURIComponent(title)}#contact`}
              >
                Discuss this solution →
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-tv-surface py-20">
        <div className="tv-container grid gap-12 lg:grid-cols-2">
          <div>
            <div className="tv-eyebrow">Industries we serve</div>
            <h2 className="mb-6 font-display text-4xl font-bold text-tv-heading">
              Designed around daily operations
            </h2>
            <p>
              A hotel needs to know when a room is ready. A clinic needs to know
              which practitioner is available. We tailor the screens,
              permissions and notifications to the decisions each team makes.
            </p>
          </div>
          <ul className="grid gap-x-6 sm:grid-cols-2">
            {industries.map((industry) => (
              <li
                key={industry}
                className="border-t border-tv-navy/15 py-3 font-semibold text-tv-heading"
              >
                {industry}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="tv-container pt-20 pb-44">
        <div className="tv-eyebrow">Why Techvelia Technologies</div>
        <h2 className="font-display text-4xl font-bold text-tv-heading">
          Simplify Complexity. Empower Businesses. Enable Growth.
        </h2>
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-tv-heading">
              Our approach
            </h3>
            We map your workflow with the people who use it, connect existing
            tools and automate repetitive steps. Role-specific screens and
            reports put key decisions within reach.
          </div>
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-tv-heading">
              Our mission
            </h3>
            We make practical software accessible to businesses so teams can
            spend less time on administration and handle more work as they grow.
          </div>
          <div>
            <h3 className="mb-3 font-display text-2xl font-bold text-tv-heading">
              Our vision
            </h3>
            We aim to become a trusted global technology partner by building
            software that scales across locations and supporting it long after
            launch.
          </div>
        </div>
      </section>
    </>
  );
}
