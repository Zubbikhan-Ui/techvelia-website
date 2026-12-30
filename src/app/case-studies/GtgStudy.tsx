import Image from "next/image";
import Link from "next/link";
import ProjectGallery from "./ProjectGallery";
import "./alif.css";

const views = [
  ["/assets/projects/gtg-learn.png", "Website overview"],
  ["/assets/projects/gtg/courses.png", "Course catalogue"],
  ["/assets/projects/gtg/certificate.png", "Certificate builder"],
  [
    "/assets/projects/gtg/mobile-courses.png",
    "Course catalogue · mobile mockup",
  ],
  ["/assets/projects/gtg/mobile-school.png", "School setup · mobile mockup"],
  ["/assets/projects/gtg/home.png", "Homepage"],
  ["/assets/projects/gtg/demo.png", "Demo request"],
  ["/assets/projects/gtg/onboarding.png", "School onboarding"],
  ["/assets/projects/gtg/contact.png", "Contact form"],
];

export default function GtgStudy() {
  return (
    <article className="alif gtg">
      <div className="wrap intro">
        <small>
          <Link href="/case-studies">Case studies</Link> / Education
        </small>
        <div className="split">
          <h1>
            GTG
            <br />
            Learn
          </h1>
          <div>
            <h3>One platform. A branded academy for every school.</h3>
            <a href="https://gtglearn.com/" rel="noopener" target="_blank">
              Visit website ↗
            </a>
          </div>
        </div>
      </div>
      <div className="sky">
        <div className="laptop">
          <Image
            unoptimized
            alt="Homepage"
            height={640}
            src="/assets/projects/gtg/home.png"
            width={1024}
          />
        </div>
      </div>
      <ul className="wrap facts">
        <li>Global Technology Gateway</li>
        <li>WordPress + LearnDash</li>
        <li>Custom development</li>
        <li>Ongoing management</li>
      </ul>
      <section className="wrap brief">
        <div className="split">
          <h2>The brief</h2>
          <p>
            Independent learners need a direct route into a course. Schools need
            their own branding, administrators and curriculum. We built both
            experiences on one WordPress platform, with separate LearnDash
            groups for each institution.
          </p>
        </div>
        <ol>
          <li>Discovery</li>
          <li>Platform design</li>
          <li>LMS development</li>
          <li>Launch</li>
          <li>Ongoing care</li>
        </ol>
      </section>
      <section className="blue">
        <div className="wrap feature">
          <div className="browser">
            <Image
              unoptimized
              alt="Course catalogue"
              height={581}
              src="/assets/projects/gtg/courses.png"
              width={1024}
            />
          </div>
          <div>
            <h2>Find the right course</h2>
            <p>
              Learners can search by keyword, filter by subject and compare
              lesson and quiz counts before enrolling. A custom PHP shortcode
              pulls the course details from LearnDash.
            </p>
            <div className="stats">
              <span>
                <b>3</b>Programmes
              </span>
              <span>
                <b>70%</b>Quiz pass mark
              </span>
            </div>
            <a
              href="https://gtglearn.com/courses/"
              rel="noopener"
              target="_blank"
            >
              Explore courses ↗
            </a>
          </div>
        </div>
      </section>
      <section className="navy">
        <div className="wrap split">
          <div>
            <h2>From demo to academy</h2>
            <p>
              A 12-field demo request captures the school’s needs. A five-step
              setup wizard lets staff save their progress as they gather logos,
              team details and course selections.
            </p>
            <h3>A workspace for each school</h3>
            <p>
              Each school gets its own group leader, learner roster and assigned
              courses. Administrators review submissions in WordPress.
            </p>
            <small>Illustrative mobile mockups</small>
          </div>
          <div className="phones">
            <Image
              unoptimized
              alt="Course catalogue · mobile mockup"
              height={844}
              src="/assets/projects/gtg/mobile-courses.png"
              width={390}
            />
            <Image
              unoptimized
              alt="School setup · mobile mockup"
              height={844}
              src="/assets/projects/gtg/mobile-school.png"
              width={390}
            />
          </div>
        </div>
      </section>
      <section className="wrap search">
        <div className="split">
          <h2>From lesson to certificate</h2>
          <p>
            GTG Learn connects course payments, protected video and automatic
            certification in one learner journey.
          </p>
        </div>
        <div className="columns">
          <div>
            <h3>Course payments</h3>
            <p>
              WooCommerce handles payments. FluentSMTP routes support requests
              through Titan email and WordPress keeps a copy.
            </p>
          </div>
          <div>
            <h3>Video protection</h3>
            <p>
              VdoCipher encrypts video streams and overlays a moving watermark
              tied to the learner’s email.
            </p>
          </div>
          <div>
            <h3>Certificates</h3>
            <p>
              Passing the quiz generates a personalised certificate with the
              learner’s name, course, completion date and unique ID.
            </p>
          </div>
        </div>
      </section>
      <ProjectGallery title="GTG Learn" views={views} />
    </article>
  );
}
