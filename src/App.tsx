import { useEffect, useState } from "react";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path d={diagonal ? "M5 19 19 5M8 5h11v11" : "M4 12h16M14 6l6 6-6 6"} />
  </svg>
);

const projects = [
  {
    number: "01",
    title: "Voyara",
    description: "Creating memories through booking hotels and enjoying your vacation",
    role: "Product designer",
    timeline: "14 weeks · 2025",
    longDescription:
      "Orbit brings emissions, operations and forecasting into one focused workspace. I partnered with climate analysts and product leadership to translate dense datasets into an interface that helps teams understand impact, test scenarios and make confident decisions.",
    outcome:
      "A flexible decision system that cut reporting time by 64% and gave every team a shared language for climate action.",
    tags: ["Product strategy", "UI Design", "UX Research", "Interaction Design"],
    color: "acid",
    homeVisual: (
      <div
        className="orbit-visual orbit-photo"
        aria-label="Voyara travel app displayed beside a red suitcase"
      >
        <img
          src="/images/orbit-voyara.png"
          alt="Voyara travel app displayed beside a red suitcase"
        />
      </div>
    ),
    visual: (
      <div className="orbit-visual" aria-label="Orbit climate dashboard preview">
        <div className="orbit-top">
          <span>ORBIT / OVERVIEW</span>
          <span>2026 — LIVE</span>
        </div>
        <div className="orbit-rings">
          <div className="orbit-label">
            <strong>64%</strong>
            <span>less carbon</span>
          </div>
        </div>
        <div className="orbit-chart">
          <span style={{ height: "34%" }} />
          <span style={{ height: "52%" }} />
          <span style={{ height: "45%" }} />
          <span style={{ height: "70%" }} />
          <span style={{ height: "63%" }} />
          <span style={{ height: "88%" }} />
          <span style={{ height: "79%" }} />
          <span style={{ height: "96%" }} />
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Credora",
    description: "A credit card for everyone and everyday use.",
    role: "Design lead",
    timeline: "10 weeks · 2025",
    longDescription:
      "Common Ground is a new kind of cultural platform for discovering local artists, gatherings and independent spaces. The work paired an expressive identity with a modular product system that lets community stories stay vibrant without losing clarity.",
    outcome:
      "A living identity and publishing platform that doubled event discovery and helped independent organizers reach new audiences.",
    tags: ["Branding","Mobile App", "UI Design", "UX Research"],
    color: "blue",
    homeVisual: (
      <div
        className="common-visual common-photo"
        aria-label="Credora credit card and mobile app presentation"
      >
        <img
          src="/images/common-ground-credora.png"
          alt="Credora credit card and mobile app presentation"
        />
      </div>
    ),
    visual: (
      <div className="common-visual" aria-label="Common Ground culture platform preview">
        <img
          src="/images/orbit-voyara.png"
          alt="Voyara travel app displayed beside a red suitcase"
        />
      </div>
    ),
  },
  {
    number: "03",
    title: "Cross & Andersen Law Group",
    description: "Reimagining everyday banking around the moments that actually matter.",
    role: "Product designer",
    timeline: "16 weeks · 2025",
    longDescription:
      "Noon reframes personal finance around daily rhythms instead of spreadsheets. Through research, prototyping and close collaboration with engineering, I shaped a calmer way to understand spending, build habits and move money.",
    outcome:
      "A tested mobile concept that increased financial comprehension while making routine money moments feel lighter and more human.",
    tags: ["Research", "Product design", "Prototype"],
    color: "orange",
    visual: (
      <div className="noon-visual" aria-label="Noon mobile banking preview">
        <div className="noon-sun" />
        <div className="phone phone-back">
          <div className="phone-header">
            <span>noon</span>
            <span>•••</span>
          </div>
          <p>Good morning, Maya</p>
          <strong className="balance">$8,420.64</strong>
          <div className="sparkline">
            <svg viewBox="0 0 200 70" fill="none">
              <path
                d="M1 57C25 65 29 28 53 39s32 12 46-8 22 15 41 6 20-29 59-28"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
        <div className="phone phone-front">
          <div className="phone-header">
            <span>noon</span>
            <span>12:32</span>
          </div>
          <p>Today’s rhythm</p>
          <div className="spend-ring">
            <strong>72%</strong>
            <span>on track</span>
          </div>
          <button type="button">
            Move money <span>→</span>
          </button>
        </div>
      </div>
    ),
  },
];

const experiments = [
  {
    id: "A",
    title: "Type / Sound",
    meta: "GENERATIVE WEB TYPE",
    style: "type",
    year: "2025",
    tools: "p5.js · Web Audio API · Variable type",
    summary: "A browser-based instrument translating rhythm and pitch into elastic letterforms.",
    question: "What if type could listen?",
    description:
      "Type / Sound explores the visual character hidden inside audio. A custom browser instrument analyzes live sound and maps volume, pitch and rhythm to the weight, width and motion of a variable typeface.",
    finding:
      "The most expressive results came from restraint: one sonic input, one typographic response and just enough unpredictability to make each session feel performed rather than generated.",
  },
  {
    id: "B",
    title: "Soft Systems",
    meta: "MATERIAL STUDY",
    style: "soft",
    year: "2024",
    tools: "Blender · WebGL · Motion",
    summary:
      "A material and motion study exploring how digital objects can feel soft, tactile and alive.",
    question: "Can an interface feel touchable?",
    description:
      "Soft Systems is an ongoing collection of digital materials that stretch, settle and respond with a sense of weight. The study looks beyond familiar glass and paper metaphors to find a warmer language for interactive objects.",
    finding:
      "Small imperfections made the forms feel most believable. Delayed motion, uneven tension and subtle surface noise gave sterile geometry a surprising sense of personality.",
  },
  {
    id: "C",
    title: "Cursor Choreography",
    meta: "INTERACTION STUDY",
    style: "cursor",
    year: "2023",
    tools: "JavaScript · CSS · Prototyping",
    summary:
      "A playful set of micro-interactions that turns an everyday pointer into the main character.",
    question: "What if the cursor had body language?",
    description:
      "Cursor Choreography treats pointing, hovering and clicking as a tiny performance. Each interaction pairs the user’s movement with a second layer of motion that anticipates, follows or playfully resists.",
    finding:
      "Personality lives in timing. A difference of a few milliseconds could shift an interaction from helpful to hesitant, or from charming to distracting.",
  },
];

function CaseStudy({ project }: { project: (typeof projects)[number] }) {
  return (
    <main className={`case-study case-study-${project.color}`}>
      <header className="case-header">
        <a className="logo" href="#top" aria-label="Mary Clayton home">
          MARY CLAYTON<span>®</span>
        </a>
        <a className="case-close" href="#work">
          Close <span>×</span>
        </a>
      </header>

      <section className="case-hero">
        <div className="case-kicker">
          <span>Case study / {project.number}</span>
          <span>Selected work</span>
        </div>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </section>

      <section className="case-overview">
        <dl>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>{project.tags.join(" · ")}</dd>
          </div>
        </dl>
        <div className="case-description">
          <span>Project overview</span>
          <p>{project.longDescription}</p>
        </div>
      </section>

      <section className="case-visual">{project.visual}</section>

      <section className="case-outcome">
        <span>(Outcome)</span>
        <p>{project.outcome}</p>
      </section>

      <footer className="case-footer">
        <a href="#work">
          <Arrow /> Back to selected work
        </a>
        <span>Mary Clayton · Product designer</span>
      </footer>
    </main>
  );
}

function PageHeader({ section }: { section: string }) {
  return (
    <header className="case-header">
      <a className="logo" href="#top" aria-label="Mary Clayton home">
        MARY CLAYTON<span>®</span>
      </a>
      <span className="page-header-title">{section}</span>
      <a className="case-close" href="#top">
        Close <span>×</span>
      </a>
    </header>
  );
}

function PageFooter() {
  return (
    <footer className="page-footer">
      <div className="page-footer-main">
        <span>Have a project in mind?</span>
        <a href="mailto:hello@nia.design">
          Let’s make
          <br />
          <em>something good.</em> <b>↗</b>
        </a>
      </div>
      <div className="page-footer-links">
        <span>© 2026 MARY CLAYTON</span>
        <nav aria-label="Footer navigation">
          <a href="#work">Work</a>
          <a href="#page/about">About</a>
          <a href="mailto:hello@nia.design">Email</a>
        </nav>
        <div>
          <a href="#linkedin">LinkedIn</a>
          <a href="#instagram">Instagram</a>
          <a href="#top">Top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function ExperimentsPage() {
  return (
    <main className="inner-page experiments-page">
      <PageHeader section="Experiments" />
      <section className="experiments-page-hero">
        <div className="case-kicker">
          <span>Playground / 2022—Now</span>
          <span>Code · Motion · Type</span>
        </div>
        <h1>
          Testing ideas
          <br />
          before they <em>behave.</em>
        </h1>
        <p>
          A collection of self-initiated studies, unfinished thoughts and tiny digital worlds. The
          point is curiosity, not polish.
        </p>
      </section>

      <section className="experiment-list">
        {experiments.map((experiment, index) => (
          <article className="experiment-row" key={experiment.id}>
            <div className={`experiment-art experiment-${experiment.style}`}>
              {experiment.style === "type" && (
                <>
                  <span>S</span>
                  <span>O</span>
                  <span>N</span>
                  <span>I</span>
                  <span>C</span>
                </>
              )}
              {experiment.style === "soft" && (
                <>
                  <i />
                  <i />
                  <i />
                </>
              )}
              {experiment.style === "cursor" && (
                <>
                  <b>CLICK</b>
                  <span className="cursor-dot" />
                  <span className="cursor-line" />
                </>
              )}
            </div>
            <div className="experiment-row-copy">
              <div>
                <span>0{index + 1}</span>
                <span>{experiment.meta}</span>
              </div>
              <h2>{experiment.title}</h2>
              <p>{experiment.summary}</p>
              <span className="experiment-status">Ongoing study</span>
              <a className="experiment-view" href={`#experiment/${experiment.id.toLowerCase()}`}>
                Open experiment <Arrow diagonal />
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="page-next">
        <span>More than pixels</span>
        <a href="#page/about">
          About Mary <Arrow diagonal />
        </a>
      </section>
      <PageFooter />
    </main>
  );
}

function ExperimentDetail({ experiment }: { experiment: (typeof experiments)[number] }) {
  return (
    <main className={`experiment-detail detail-${experiment.style}`}>
      <PageHeader section="Experiment" />
      <section className="experiment-detail-hero">
        <div className="case-kicker">
          <span>Experiment / {experiment.id}</span>
          <span>{experiment.year}</span>
        </div>
        <p>{experiment.meta}</p>
        <h1>{experiment.title}</h1>
        <div className={`experiment-art experiment-${experiment.style}`}>
          {experiment.style === "type" && (
            <>
              <span>S</span>
              <span>O</span>
              <span>N</span>
              <span>I</span>
              <span>C</span>
            </>
          )}
          {experiment.style === "soft" && (
            <>
              <i />
              <i />
              <i />
            </>
          )}
          {experiment.style === "cursor" && (
            <>
              <b>CLICK</b>
              <span className="cursor-dot" />
              <span className="cursor-line" />
            </>
          )}
        </div>
      </section>

      <section className="experiment-brief">
        <div>
          <span>Year</span>
          <p>{experiment.year}</p>
        </div>
        <div>
          <span>Built with</span>
          <p>{experiment.tools}</p>
        </div>
        <div className="experiment-question">
          <span>The question</span>
          <h2>{experiment.question}</h2>
        </div>
      </section>

      <section className="experiment-story">
        <span>(The study)</span>
        <p>{experiment.description}</p>
      </section>

      <section className="experiment-stage" aria-hidden="true">
        {experiment.style === "type" && (
          <div className="type-stage">
            <span>LISTEN</span>
            <div className="sound-bars">
              {Array.from({ length: 18 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
            <b>LOUD / SOFT</b>
          </div>
        )}
        {experiment.style === "soft" && (
          <div className="soft-stage">
            <i />
            <i />
            <i />
            <span>PRESS / PULL / RELEASE</span>
          </div>
        )}
        {experiment.style === "cursor" && (
          <div className="cursor-stage">
            <span>FOLLOW</span>
            <i>↖</i>
            <b>DON’T CLICK</b>
            <i>↖</i>
          </div>
        )}
      </section>

      <section className="experiment-finding">
        <span>(What I learned)</span>
        <blockquote>{experiment.finding}</blockquote>
      </section>

      <section className="experiment-next">
        <span>Next experiment</span>
        <a
          href={`#experiment/${experiments[(experiments.indexOf(experiment) + 1) % experiments.length].id.toLowerCase()}`}
        >
          {experiments[(experiments.indexOf(experiment) + 1) % experiments.length].title}
          <Arrow diagonal />
        </a>
        <a className="all-experiments" href="#page/experiments">
          View all experiments
        </a>
      </section>
      <PageFooter />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="inner-page about-page">
      <PageHeader section="About" />
      <section className="about-page-hero">
        <div className="case-kicker">
          <span>Mary Clayton / Product designer</span>
          <span>Phoenix, Arizona</span>
        </div>
        <h1>
          Designing for
          <br />
          the <em>messy middle.</em>
        </h1>
        <div className="about-intro">
          <span>(Hello)</span>
          <p>
            I’m Mary, a product designer who turns complex systems into experiences with clarity,
            character and care.
          </p>
        </div>
      </section>

      <section className="about-profile">
        <div className="portrait-art" aria-label="Abstract portrait of Mary Clayton">
          <div className="portrait-orbit" />
          <div className="portrait-face">MC</div>
          <span>Curious by default</span>
        </div>
        <div className="profile-copy">
          <p>
            I work across strategy, research and interface design to make ambitious digital products
            feel natural. My favorite projects sit at the intersection of useful and unexpected.
          </p>
          <p>
            Over the last two years, I’ve helped early-stage teams find their first product language
            and established organizations rethink the systems behind everyday experiences.
          </p>
          <p>
            When I’m not moving frames around, I’m probably collecting odd signage, making
            generative type or hiking somewhere around the Sonoran Desert.
          </p>
        </div>
      </section>

      <section className="capabilities">
        <div className="section-label">
          <span>(How I help)</span>
          <span>Capabilities</span>
        </div>
        <div className="capability-list">
          {[
            [
              "01",
              "Product strategy",
              "Framing the right problem, mapping opportunities and creating a clear path forward.",
            ],
            [
              "02",
              "Experience design",
              "Turning complex journeys into intuitive systems, flows and interfaces.",
            ],
            [
              "03",
              "Prototyping",
              "Making ideas tangible early through interaction, motion and creative code.",
            ],
            [
              "04",
              "Design direction",
              "Building expressive visual languages that teams can use and evolve.",
            ],
          ].map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-quote">
        <span>My north star</span>
        <blockquote>
          “Make it clear.
          <br />
          <em>Then make it memorable.</em>”
        </blockquote>
      </section>

      <PageFooter />
    </main>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [route, setRoute] = useState(() => window.location.hash);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  const activeProject = projects.find(
    (project) =>
      project.title.toLowerCase().replace(" ", "-") === route.replace("#case-study/", ""),
  );
  const activeExperiment = experiments.find(
    (experiment) => experiment.id.toLowerCase() === route.replace("#experiment/", ""),
  );

  if (route.startsWith("#case-study/") && activeProject) {
    return <CaseStudy project={activeProject} />;
  }

  if (route.startsWith("#experiment/") && activeExperiment) {
    return <ExperimentDetail experiment={activeExperiment} />;
  }

  if (route === "#page/experiments") return <ExperimentsPage />;
  if (route === "#page/about") return <AboutPage />;

  return (
    <main>
      <header className="site-header">
        <a className="logo" href="#top" aria-label="Mary Clayton home">
          MARY CLAYTON<span>®</span>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>
            Work
          </a>
          <a href="#page/about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="mailto:maryclaytonpm@gmail.com" onClick={() => setMenuOpen(false)}>
            maryclaytonpm@gmail.com <span>↗</span>
          </a>
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="ux-background" aria-hidden="true">
          <div className="ux-grid" />
          <div className="ux-frame ux-frame-a">
            <span />
            <i />
            <i />
            <b />
          </div>
          <div className="ux-frame ux-frame-b">
            <span />
            <i />
            <i />
            <i />
          </div>
          <svg className="ux-flow" viewBox="0 0 1000 650" preserveAspectRatio="none">
            <path d="M80 490 C230 370 300 560 455 405 S710 220 925 320" />
            <path d="M160 110 C300 220 345 120 480 205 S720 515 885 470" />
          </svg>
          <span className="ux-node ux-node-a" />
          <span className="ux-node ux-node-b" />
          <span className="ux-node ux-node-c" />
          <span className="ux-cursor ux-cursor-a">↖</span>
          <span className="ux-cursor ux-cursor-b">↖</span>
        </div>
        <div className="eyebrow">
          <span>Product designer</span>
          <span>Phoenix, Arizona</span>
        </div>
        <h1>
          I design <span className="outlined">bold</span>
          <br />
          ideas into <em>real</em>
          <br />
          <span className="shifted">experiences.</span>
        </h1>
        <div className="hero-foot">
          <p>
            Product designer and creative coder exploring the space between utility, culture and a
            little bit of strange.
          </p>
          <a href="#work" className="circle-link" aria-label="Scroll to selected work">
            <Arrow />
          </a>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          <span>SELECTED WORK</span>
          <i>✳</i>
          <span>2018-2026</span>
          <i>✳</i>
          <span>SELECTED WORK</span>
          <i>✳</i>
          <span>2022—2025</span>
          <i>✳</i>
        </div>
      </div>

      <section className="work-section" id="work">
        <div className="section-label">
          <span>(01)</span>
          <span>FEATURED CASE STUDIES</span>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <article className={`project project-${project.color}`} key={project.title}>
              <div className="project-copy">
                <span className="project-number">{project.number}</span>
                <div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                </div>
                <ul>
                  {project.tags.map((tag) => (
                    <li className={tag === "Branding" ? "no-top-line" : undefined} key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <a href={`#case-study/${project.title.toLowerCase().replace(" ", "-")}`}>
                  View case study <Arrow diagonal />
                </a>
              </div>
              <div className="project-art">
                {"homeVisual" in project ? project.homeVisual : project.visual}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-label">
          <span>(03)</span>
          <span>A LITTLE ABOUT ME</span>
        </div>
        <div className="about-grid">
          <h2>
            Good design should feel <em>obvious</em> in hindsight.
          </h2>
          <div className="about-copy">
            <p>
              I’m Mary, a product designer who turns complex systems into experiences with clarity,
              character and care.
            </p>
            <a href="mailto:hello@nia.design">
              More about me <Arrow />
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <p>Have a project in mind?</p>
          <a href="mailto:hello@nia.design">
            Let’s make
            <br />
            <em>something good.</em> <span>↗</span>
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2025 NIA STUDIO</span>
          <div>
            <a href="#linkedin">LINKEDIN</a>
            <a href="#are.na">ARE.NA</a>
            <a href="#instagram">INSTAGRAM</a>
          </div>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
