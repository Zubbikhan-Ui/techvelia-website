import Image from "next/image";
import Link from "next/link";
import ProjectGallery from "./ProjectGallery";
import "./alif.css";

const views = [
  ["/assets/projects/alif-estates.png", "Homepage"],
  ["/assets/projects/alif/developers.jpg", "Danube development gallery"],
  ["/assets/projects/alif/journal.jpg", "Market journal"],
  ["/assets/projects/alif/phone.jpg", "Mobile developer directory"],
  ["/assets/projects/alif/contact.jpg", "Mobile contact page"],
  ["/assets/projects/alif/about.jpg", "About Alif"],
  ["/assets/projects/alif/services.jpg", "Property services"],
  ["/assets/projects/alif/sobha.jpg", "Sobha developments"],
  ["/assets/projects/alif/partners.jpg", "Partner programme"],
];

const site = "https://alifestates.ae/";
const seo = [
  ["Page metadata", "Distinct titles and descriptions introduce the brokerage, developer directory and contact page to searchers."],
  ["Canonical links", "Direct links take buyers to each developer. A canonical URL identifies the shared directory for search engines."],
  ["Structured data", "JSON-LD on the homepage and contact page describes the business and its pages in a machine-readable format."],
];

export default function AlifStudy() {
  return <article className="alif">
    <div className="wrap intro">
      <small><Link href="/case-studies">Case studies</Link> / Real estate</small>
      <div className="split">
        <h1>Alif<br/>Properties</h1>
        <div><h3>A digital home for<br/>Dubai real estate.</h3>
          <a href={site} target="_blank" rel="noopener">Visit website ↗</a>
        </div>
      </div>
    </div>
    <div className="sky">
      <div className="laptop">
        <Image priority unoptimized width={1899} height={870} src="/assets/projects/alif-estates.png" alt="Alif Properties homepage overlooking Dubai"/>
      </div>
    </div>
    <ul className="wrap facts">
      {["Dubai, UAE","WordPress + Elementor","Design & development","Ongoing management"].map(item => <li key={item}>{item}</li>)}
    </ul>
    <section className="wrap brief">
      <div className="split">
        <h2>The brief</h2>
        <p>Alif needed a way for buyers to explore Dubai properties and speak to an advisor. We started from scratch, secured design approval and built the site in WordPress. Techvelia continues to manage it today.</p>
      </div>
      <ol>{["Discovery","Design approval","Development","Launch","Ongoing care"].map(step => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className="blue">
      <div className="wrap feature">
        <div className="browser">
          <Image unoptimized width={1350} height={810} src="/assets/projects/alif/developers.jpg" alt="Danube gallery with Greenz location and starting price"/>
        </div>
        <div>
          <h2>Explore by developer</h2>
          <p>Choose Danube, swipe between Greenz, Bayz102 and Breez, then compare starting prices and locations before opening a project.</p>
          <div className="stats"><span><b>17</b>Developers</span><span><b>46</b>Projects</span></div>
          <a href={site+"our-developers/"} target="_blank" rel="noopener">Explore the directory ↗</a>
        </div>
      </div>
    </section>
    <section className="navy">
      <div className="wrap split">
        <div>
          <h2>From browsing to enquiry</h2>
          <p>On mobile, buyers can explore developments, call an advisor or send a contact form.</p>
          <h3>WhatsApp enquiries</h3>
          <p>Each of Alif’s six services opens a tailored message. A buyer asking about off-plan guidance can add a budget and preferred area before sending.</p>
        </div>
        <div className="phones">
          <Image unoptimized width={390} height={844} src="/assets/projects/alif/phone.jpg" alt="Developer directory on mobile"/>
          <Image unoptimized width={390} height={844} src="/assets/projects/alif/contact.jpg" alt="Call and WhatsApp actions on mobile"/>
        </div>
      </div>
    </section>
    <section className="wrap search">
      <div className="split"><h2>Built for search</h2><p>From a search for the firm to a specific developer, each page gives visitors a clear route to relevant property advice.</p></div>
      <div className="columns">{seo.map(([title,copy]) => <div key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div>
    </section>
    <ProjectGallery title="Alif Properties" views={views}/>
  </article>;
}
