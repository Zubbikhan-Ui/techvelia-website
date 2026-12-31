import Image from "next/image";
import Link from "next/link";
import { technologyServices } from "@/data/technologies";

export function TechnologiesSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section
      id="technologies"
      className={
        standalone ? "bg-tv-navy text-white pt-40 pb-20" : "bg-tv-surface py-20"
      }
    >
      <div className="tv-container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div
              className={
                standalone ? "tv-eyebrow tv-eyebrow--dark" : "tv-eyebrow"
              }
            >
              Techvelia Technologies
            </div>
            <Heading
              className={`font-display font-bold leading-[1.04] tracking-tight text-[clamp(2.25rem,4.3vw,4.4rem)] ${standalone ? "text-white" : "text-tv-heading"}`}
            >
              Smart Systems.
              <br />
              Simplified Business.
            </Heading>
            <p
              className={`my-6 max-w-xl text-lg ${standalone ? "text-white/80" : "text-tv-body"}`}
            >
              {standalone
                ? "Techvelia Technologies is the business software and SaaS division of Techvelia. We build systems that connect transactions, customer records and day-to-day operations across your locations."
                : "Manage sales, reservations and inventory across locations. Our technology division builds business software and automates the work between teams."}
            </p>
            <Link
              className="inline-flex rounded-full bg-tv-blue px-6 py-3 font-bold text-white hover:bg-tv-blue-deep"
              href={standalone ? "#solutions" : "/technologies"}
            >
              {standalone ? "Find your solution ↓" : "Explore Technologies →"}
            </Link>
          </div>
          <Image
            src="/assets/technology-pos.webp"
            alt="Café point-of-sale concept with an itemised order and card terminal"
            width={1448}
            height={1086}
            sizes="(min-width:1024px) 46vw, 94vw"
            priority={standalone}
            className="w-full rounded-[28px] shadow-float"
          />
        </div>
        {!standalone && (
          <div className="mt-12 grid gap-x-9 md:grid-cols-2 lg:grid-cols-3">
            {technologyServices.map(({ id, title }) => (
              <Link
                key={id}
                href={`/technologies#${id}`}
                className="flex items-center justify-between gap-3 border-t border-tv-navy/15 py-4 font-display font-semibold text-tv-heading hover:text-tv-blue"
              >
                {title}
                <span className="text-tv-blue" aria-hidden>
                  ↗
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
