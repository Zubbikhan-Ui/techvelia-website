import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/home-projects";
import ProjectGallery from "./ProjectGallery";
import { studies } from "./studies";
import "./alif.css";

export default function PortfolioStudy({
  project,
}: {
  project: (typeof PROJECTS)[number];
}) {
  const { slug, title, category, href } = project;
  const study = studies[slug];
  const game = slug === "gamified-lsd";
  const folder = "/assets/projects/" + slug + "/";
  const views = study.captions.map((caption, i) => [
    folder + i + ".webp",
    caption,
  ]);
  const art =
    "/assets/projects/" +
    (game ? "gamified-lsd/background" : "homepage/" + slug) +
    ".webp";
  return (
    <article className={game ? "alif portfolio game" : "alif portfolio"}>
      <div className="wrap intro">
        <small>
          <Link href="/case-studies">Case studies</Link> / {category}
        </small>
        <div className="split">
          <h1>{title}</h1>
          <div>
            <h3>{study.heading}</h3>
            <a href={href} target="_blank" rel="noopener">
              Visit website ↗
            </a>
          </div>
        </div>
      </div>
      <div
        className="sky"
        style={{
          backgroundImage:
            "linear-gradient(white,transparent 50%),url(" + art + ")",
        }}
      >
        <div className="laptop">
          <Image
            priority
            unoptimized
            width={1440}
            height={860}
            src={views[0][0]}
            alt={views[0][1]}
          />
        </div>
      </div>
      <ul className="wrap facts">
        {study.facts.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <section className="wrap brief">
        <div className="split">
          <h2>The brief</h2>
          <p>{study.brief}</p>
        </div>
        <ol>
          {study.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="blue">
        <div className="wrap feature">
          <div className="browser" data-domain={new URL(href).hostname}>
            <Image
              unoptimized
              width={1440}
              height={860}
              src={views[1][0]}
              alt={views[1][1]}
            />
          </div>
          <div>
            <h2>{study.feature[0]}</h2>
            <p>{study.feature[1]}</p>
            {game && (
              <div className="stats">
                <span>
                  <b>15</b>Missions
                </span>
                <span>
                  <b>242</b>Steps
                </span>
              </div>
            )}
            <a href="#gallery">Explore the gallery ↓</a>
          </div>
        </div>
      </section>
      <section className="navy">
        <div className="wrap split">
          <div>
            <h2>{study.focus[0]}</h2>
            <p>{study.focus[1]}</p>
            <h3>{study.focus[2]}</h3>
            <p>{study.focus[3]}</p>
            {game && <small>Original character artwork · Aiman and Mei</small>}
          </div>
          <div className="phones">
            {views.slice(3, 5).map(([src, alt]) => (
              <Image
                key={src}
                unoptimized
                width={390}
                height={844}
                src={src}
                alt={alt}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="wrap search">
        <div className="split">
          <h2>{study.summary[0]}</h2>
          <p>{study.summary[1]}</p>
        </div>
        <div className="columns">
          {study.details.map(([label, text]) => (
            <div key={label}>
              <h3>{label}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <div id="gallery">
        <ProjectGallery title={title} views={views} />
      </div>
    </article>
  );
}
