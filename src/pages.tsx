import { useState } from "react";
import { projects } from "./projects";

/* ==========================================================================
   ABOUT PAGE — CLONE DESIGN FROM 3 EDITORIAL REFERENCE IMAGES
   Ref 1: Mael Voss "The person behind the work."
   Ref 2: Velisse "Why with me?" & "My Core Capabilities" & Dark Banner CTA
   Ref 3: "Design Process" (01 to 06 numbered stages with floating accent cards)
   ========================================================================== */

const designPrinciples = [
  {
    num: "/01",
    title: "Creative Clarity",
    description:
      "I turn complex ideas into clean, thoughtful interfaces that communicate clearly and effectively. Every element serves a purpose and helps users accomplish their goals without friction.",
  },
  {
    num: "/02",
    title: "Reliable Collaboration",
    description:
      "A smooth, transparent process is just as important as the final design. I prioritize clear, timely communication at every stage of research, ideation, and handoff.",
  },
  {
    num: "/03",
    title: "User-Focused Design",
    description:
      "I approach every project with deep empathy, understanding user behaviors, expectations, and pain points to craft intuitive experiences that feel natural.",
  },
  {
    num: "/04",
    title: "Quality Over Everything",
    description:
      "From spacing and typography to micro-interactions and tactile feedback, small details contribute to a lasting, elevated impression.",
  },
];

const designProcessStages = [
  {
    num: "01",
    tag: "1 week",
    title: "Discover & Understand",
    description:
      "I start by understanding the project, its core objectives, target audience, and business requirements. I explore the problem space, analyze competitors, and identify exactly what needs to be solved.",
    activities: [
      "Project understanding",
      "Requirement gathering",
      "Stakeholder discussions",
      "Competitor analysis",
      "User & business goals",
    ],
  },
  {
    num: "02",
    tag: "1 week",
    title: "Research & Define",
    description:
      "I explore user expectations, identify pain points, and organize the findings to establish a clear design direction and actionable user personas.",
    activities: [
      "User research",
      "User behavior analysis",
      "Competitor research",
      "User personas",
      "Problem definition",
      "User journey mapping",
    ],
  },
  {
    num: "03",
    tag: "1 week",
    title: "Information Architecture",
    description:
      "I organize content and functionality into a logical, hierarchical structure so users can navigate the digital product naturally and effortlessly.",
    activities: [
      "Information architecture",
      "User flows",
      "Navigation planning",
      "Content hierarchy",
      "Task flows",
    ],
  },
  {
    num: "04",
    tag: "1 week",
    title: "Wireframing & Ideation",
    description:
      "I translate conceptual ideas into low-fidelity layouts and explore different ways to solve identified problems before moving into high-fidelity visual design.",
    activities: [
      "Sketching",
      "Low-fidelity wireframes",
      "Layout exploration",
      "Interaction planning",
      "Early design validation",
    ],
  },
  {
    num: "05",
    tag: "2 weeks",
    title: "UI Design & Prototyping",
    description:
      "I transform validated wireframes into polished interfaces while establishing visual consistency, design systems, and responsive interactive prototypes.",
    activities: [
      "High-fidelity UI design",
      "Typography & color systems",
      "Design systems & components",
      "Responsive layouts",
      "Interactive prototypes",
      "Micro-interactions",
    ],
  },
  {
    num: "06",
    tag: "1 week",
    title: "Testing & Refinement",
    description:
      "I review the experience, collect stakeholder and user feedback, identify usability issues, and refine the design specifications before developer handoff.",
    activities: [
      "Usability review",
      "Design iterations",
      "Feedback implementation",
      "Responsive validation",
      "Developer handoff",
      "Design specifications",
    ],
  },
];

const bigCapabilities = [
  "UI/UX DESIGN",
  "SAAS & DASHBOARD PLATFORMS",
  "MOBILE APP EXPERIENCES",
  "DESIGN SYSTEMS & TOKENS",
  "AI-ASSISTED PRODUCT DESIGN",
  "FRONTEND DEV BY VIBE CODING",
  "INTERACTIVE PROTOTYPING",
  "UX PROBLEM SOLVING",
];

const toolsList = [
  { name: "Figma", category: "Design Tools" },
  { name: "Figma AI", category: "AI Design Tools" },
  { name: "UX Pilot", category: "AI Design Tools" },
  { name: "Stitch", category: "AI Design & Frontend" },
  { name: "Adobe XD", category: "Design Tools" },
  { name: "Adobe Photoshop", category: "Design Tools" },
  { name: "Adobe Illustrator", category: "Design Tools" },
  { name: "Vibe Coding (Frontend)", category: "Frontend Dev" },
];

const designSkills = [
  "User Research",
  "Wireframing",
  "User Flows",
  "Information Architecture",
  "UI Design",
  "UX Design",
  "AI-Driven Design (Figma AI, UX Pilot, Stitch)",
  "Frontend Development by Vibe Coding",
  "Prototyping",
  "Responsive Design",
  "Design Systems",
  "Interaction Design",
  "Usability Principles",
  "Developer Handoff",
];

const journeyMilestones = [
  {
    period: "Present Practice",
    role: "Lead UI/UX Designer",
    focus: "Web, Mobile & SaaS Product Ecosystems",
    summary:
      "Designing end-to-end user experiences that balance user needs with functional clarity. Leading design systems, responsive architectures, and high-fidelity interaction prototypes for modern platforms.",
  },
  {
    period: "Product Design",
    role: "Digital Systems & Interfaces",
    focus: "Cross-functional Collaboration",
    summary:
      "Crafting multi-platform experiences including staffing platforms (Flexshft), Web3 platform interfaces (Hotcoin), and brand systems (Tiny Bits). Partnering closely with frontend engineers, product managers, and founders.",
  },
  {
    period: "Methodology",
    role: "Human-Centered Design",
    focus: "Research, IA & Prototyping",
    summary:
      "Deepening user-centric design methodologies: information architecture, interactive wireframing, usability reviews, and scalable design token specifications.",
  },
  {
    period: "Foundation",
    role: "Design Education & Training",
    focus: "UI/UX & Visual Communication",
    summary:
      "Specialized training in UI/UX principles, design thinking, layout composition, typography, and responsive web standards.",
  },
];

export function AboutPage({
  onNavigate,
}: {
  onNavigate?: (route: string) => void;
} = {}) {
  const [activeStage, setActiveStage] = useState<number>(0);

  return (
    <main className="page-scroll about-page jj-about-page">
      {/* ====================================================================
          01. HERO: EDITORIAL OPENING & METADATA
          ==================================================================== */}
      <section className="jj-hero page-container" aria-labelledby="jj-hero-title">
        <div className="jj-hero-meta-row">
          <span className="jj-kicker">ABOUT / ARCHANA SHAJU</span>
          <span className="jj-status-pill">
            <span className="jj-status-dot" aria-hidden="true" />
            AVAILABLE FOR SELECT PROJECTS
          </span>
        </div>

        <h1 id="jj-hero-title" className="jj-hero-headline">
          Product designer &amp; creative technologist crafting{" "}
          <span className="jj-headline-muted">clear, human-centered</span> digital experiences.
        </h1>

        <div className="jj-hero-subgrid">
          <div className="jj-hero-facts">
            <div className="jj-fact-item">
              <span className="jj-fact-label">EXPERIENCE</span>
              <span className="jj-fact-value">3+ Years</span>
            </div>
            <div className="jj-fact-item">
              <span className="jj-fact-label">FOCUS</span>
              <span className="jj-fact-value">UI/UX · SaaS · AI Workflows</span>
            </div>
            <div className="jj-fact-item">
              <span className="jj-fact-label">LOCATION</span>
              <span className="jj-fact-value">Remote · Worldwide</span>
            </div>
          </div>

          <p className="jj-hero-intro">
            I partner with founders and product teams to turn complex ideas into intuitive,
            high-craft interfaces—bridging early-stage research, scalable design systems, and
            AI-assisted frontend prototyping.
          </p>
        </div>
      </section>

      {/* ====================================================================
          02. STORY & STICKY PORTRAIT
          ==================================================================== */}
      <section className="jj-story page-container" aria-label="Biography">
        <div className="jj-divider" />
        <div className="jj-story-grid">
          <aside className="jj-portrait-col">
            <div className="jj-portrait-frame">
              <img
                src="/archana.jpg"
                alt="Archana Shaju — UI/UX Designer"
                className="jj-portrait-img"
              />
            </div>
            <div className="jj-portrait-meta">
              <span>ARCHANA SHAJU</span>
              <span>UI/UX DESIGNER</span>
            </div>
          </aside>

          <div className="jj-bio-col">
            <h2 className="jj-bio-lead">
              Design done right changes how people feel about a product before they say a word.
            </h2>
            <div className="jj-bio-body">
              <p>
                I'm Archana, a UI/UX Designer with over 3 years of experience creating thoughtful
                digital products that balance user needs, functionality, and visual clarity.
              </p>
              <p>
                My work spans web, mobile, and SaaS platforms—from discovery research, information
                architecture, and wireframing to scalable design systems, AI-assisted exploration
                (Figma AI, UX Pilot, Stitch), and live frontend prototyping through vibe coding.
              </p>
            </div>

            <div className="jj-bio-actions">
              <button
                type="button"
                className="btn-editorial btn-primary"
                onClick={() => onNavigate?.("contact")}
              >
                Let's Talk <span>→</span>
              </button>
              <button
                type="button"
                className="btn-editorial btn-secondary"
                onClick={() => onNavigate?.("works")}
              >
                View Selected Work <span>↗</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          03. EXPERIENCE TIMELINE
          ==================================================================== */}
      <section className="jj-experience page-container" aria-labelledby="jj-exp-title">
        <div className="jj-divider" />
        <div className="jj-section-head">
          <span className="jj-kicker">01 / EXPERIENCE</span>
          <h2 id="jj-exp-title" className="jj-section-title">
            The expertise behind every detail.
          </h2>
        </div>

        <div className="jj-exp-list" role="list">
          {journeyMilestones.map((m, i) => (
            <article className="jj-exp-row" key={i} role="listitem">
              <div className="jj-exp-period">{m.period}</div>
              <div className="jj-exp-role-col">
                <h3 className="jj-exp-role">{m.role}</h3>
                <span className="jj-exp-focus">{m.focus}</span>
              </div>
              <p className="jj-exp-summary">{m.summary}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ====================================================================
          04. DESIGN PROCESS (STICKY LEFT + INTERACTIVE STAGES)
          ==================================================================== */}
      <section className="jj-process page-container" aria-labelledby="jj-process-title">
        <div className="jj-divider" />
        <div className="jj-process-grid">
          <aside className="jj-process-aside">
            <span className="jj-kicker">02 / METHODOLOGY</span>
            <h2 id="jj-process-title" className="jj-section-title">
              How I work.
            </h2>
            <p className="jj-process-blurb">
              Every project is unique, but my process follows a six-stage rhythm that turns
              ambiguity into shipped, measurable products.
            </p>
            <div className="jj-process-preview-card">
              <img
                src="/projects/clay.jpg"
                alt="Design system architecture visual"
                className="jj-process-preview-img"
              />
              <span className="jj-process-preview-caption">
                SYSTEM ARCHITECTURE // STAGE {designProcessStages[activeStage]?.num}
              </span>
            </div>
          </aside>

          <div className="jj-process-list" role="list">
            {designProcessStages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <article
                  key={stage.num}
                  role="listitem"
                  className={`jj-process-item ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                >
                  <div className="jj-process-item-top">
                    <span className="jj-process-num">{stage.num}</span>
                    <h3 className="jj-process-name">{stage.title}</h3>
                    <span className="jj-process-tag">{stage.tag}</span>
                  </div>
                  <p className="jj-process-desc">{stage.description}</p>
                  <ul className="jj-process-activities">
                    {stage.activities.map((act) => (
                      <li key={act} className="jj-process-act-pill">
                        {act}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          05. PRINCIPLES & CAPABILITIES
          ==================================================================== */}
      <section className="jj-principles page-container" aria-labelledby="jj-principles-title">
        <div className="jj-divider" />
        <div className="jj-section-head">
          <span className="jj-kicker">03 / PRINCIPLES</span>
          <h2 id="jj-principles-title" className="jj-section-title">
            Why work with me.
          </h2>
        </div>

        <div className="jj-principles-grid">
          {designPrinciples.map((item) => (
            <div className="jj-principle-card" key={item.num}>
              <span className="jj-principle-num">{item.num}</span>
              <h3 className="jj-principle-title">{item.title}</h3>
              <p className="jj-principle-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="jj-capabilities page-container" aria-labelledby="jj-cap-title">
        <div className="jj-divider" />
        <div className="jj-section-head">
          <span className="jj-kicker">04 / CAPABILITIES &amp; TOOLKIT</span>
          <h2 id="jj-cap-title" className="jj-section-title">
            What I bring to the table.
          </h2>
        </div>

        <div className="jj-cap-stack" role="list">
          {bigCapabilities.map((cap) => (
            <div className="jj-cap-row" key={cap} role="listitem">
              <span className="jj-cap-text">{cap}</span>
              <span className="jj-cap-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          ))}
        </div>

        <div className="jj-toolkit-grid">
          <div className="jj-toolkit-box">
            <h3 className="jj-toolkit-label">DESIGN, AI &amp; VIBE CODING TOOLS</h3>
            <div className="jj-toolkit-pills">
              {toolsList.map((t) => (
                <span className="jj-tool-pill" key={t.name}>
                  {t.name}
                </span>
              ))}
            </div>
          </div>
          <div className="jj-toolkit-box">
            <h3 className="jj-toolkit-label">CORE SKILLS</h3>
            <div className="jj-toolkit-pills">
              {designSkills.map((s) => (
                <span className="jj-tool-pill jj-tool-pill--subtle" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          06. CLOSING CTA
          ==================================================================== */}
      <section className="jj-cta page-container" aria-labelledby="jj-cta-title">
        <div className="jj-cta-card">
          <span className="jj-kicker jj-kicker--light">NEXT STEP</span>
          <h2 id="jj-cta-title" className="jj-cta-title">
            Let&apos;s design something meaningful.
          </h2>
          <p className="jj-cta-desc">
            Have an idea or product challenge? I&apos;m open to select freelance projects,
            collaborations, and full-time product design roles.
          </p>
          <div className="jj-cta-actions">
            <button
              type="button"
              className="btn-editorial btn-primary light-invert"
              onClick={() => onNavigate?.("contact")}
            >
              Let&apos;s Talk <span>→</span>
            </button>
            <button
              type="button"
              className="btn-editorial btn-secondary dark-outline"
              onClick={() => onNavigate?.("works")}
            >
              View Selected Work <span>↗</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ==========================================================================
   WORKS PAGE (PRESERVED)
   ========================================================================== */

export function WorksPage({ onNavigate }: { onNavigate?: (route: string) => void } = {}) {
  const [mode, setMode] = useState<"grid" | "list" | "wheel">("grid");
  return (
    <main className="page-scroll lab-page">
      <div className="lab-intro page-container">
        <p className="section-label">WORKS :: SELECTED PROJECTS</p>
        <h1>Selected Works.</h1>
        <p>Featured client commissions, digital products, brand engineering, and web ecosystems.</p>
      </div>
      <section className={`lab-catalogue lab-${mode}`} aria-label="Works & projects">
        {projects.map((item, index) => {
          const internalRoute = item.slug === "ftg-connect" ? "farad-connect" : item.slug;
          const isInternal =
            item.slug === "flexshft" ||
            item.slug === "hotcoin" ||
            item.slug === "tiny-bits" ||
            item.slug === "ftg-connect" ||
            item.slug === "heeds" ||
            item.slug === "ucollabit";
          return (
            <a
              className="experiment"
              href={item.href}
              key={item.slug}
              target={isInternal ? undefined : "_blank"}
              rel={isInternal ? undefined : "noreferrer"}
              onClick={(event) => {
                if (isInternal && onNavigate) {
                  event.preventDefault();
                  onNavigate(internalRoute);
                }
              }}
            >
            <div className="experiment-image">
              <img src={`/projects/${item.slug}.jpg`} alt={item.name} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="experiment-meta">
              <h2>{item.name}</h2>
              <div>
                <span>{item.collab.toUpperCase()}</span>
                <b>{item.year}</b>
              </div>
            </div>
          </a>
          );
        })}
      </section>
      <div className="lab-switcher">
        <button onClick={() => setMode("list")} className={mode === "list" ? "active" : ""}>
          List
        </button>
        <button onClick={() => setMode("wheel")} className={mode === "wheel" ? "active" : ""}>
          Wheel
        </button>
        <button onClick={() => setMode("grid")} className={mode === "grid" ? "active" : ""}>
          Grid
        </button>
      </div>
    </main>
  );
}

export { WorksPage as LabPage };

/* ==========================================================================
   CONTACT PAGE — ARCHANA · UI/UX DESIGNER
   ========================================================================== */

const projectTypes = [
  "Product Design (UI/UX)",
  "Web & Mobile Design",
  "Design System",
  "General Collaboration",
];

export function ContactPage({
  onNavigate,
}: {
  onNavigate?: (route: string) => void;
} = {}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Product Design (UI/UX)");
  const [message, setMessage] = useState("");
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const copyEmail = () => {
    navigator.clipboard?.writeText("archanashaju@gmail.com").then(
      () => {
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2400);
      },
      () => {
        setCopyFeedback(true);
        setTimeout(() => setCopyFeedback(false), 2400);
      }
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMessage("");

    // Form validations
    if (!name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      setErrorMessage("Please write a message before sending.");
      return;
    }

    setFormStatus("submitting");

    // Compose mailto destination
    const subjectLine = `[Inquiry: ${projectType}] from ${name}`;
    const emailBody = `Hi Archana,\n\n${message}\n\nProject Type: ${projectType}\nFrom: ${name} (${email})`;
    const mailtoUrl = `mailto:archanashaju@gmail.com?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(emailBody)}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setFormStatus("success");
    }, 600);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setFormStatus("idle");
    setErrorMessage("");
  };

  return (
    <main className="page-scroll contact-page">
      {/* SECTION 01 — CONTACT HERO */}
      <section className="contact-hero page-container" aria-labelledby="contact-hero-title">
        <div className="contact-hero-top">
          <div className="hero-kicker-pill">
            <span className="live-dot" aria-hidden="true" />
            <span>CONTACT // GET IN TOUCH</span>
          </div>
          <div className="hero-status-pill">
            <span>AVAILABLE WORLDWIDE · REMOTE & FREELANCE</span>
          </div>
        </div>

        <div className="contact-hero-editorial">
          <h1 id="contact-hero-title" className="contact-hero-heading">
            Let's create something meaningful.
          </h1>
          <p className="contact-hero-desc">
            Have a project in mind, an exciting opportunity, or simply want to connect? I'd love to
            hear from you. Let's start a conversation.
          </p>
          <p className="contact-hero-subnote">Good things start with a conversation.</p>
        </div>
      </section>

      {/* SECTION 02 & 03 — CONTACT INFO & CONTACT FORM */}
      <section className="contact-main-section page-container">
        <div className="contact-editorial-layout">
          {/* SECTION 02 — CONTACT INFORMATION */}
          <aside className="contact-sidebar">
            <div className="contact-card-box">
              <span className="sidebar-kicker">DIRECT CHANNELS</span>
              <div className="contact-direct-group">
                <span className="direct-label">EMAIL ADDRESS</span>
                <a
                  href="mailto:archanashaju@gmail.com"
                  className="direct-email-link"
                  title="Send email to Archana"
                >
                  archanashaju@gmail.com
                </a>
                <button
                  type="button"
                  className="btn-copy-email"
                  onClick={copyEmail}
                  aria-live="polite"
                >
                  {copyFeedback ? "✓ Copied to clipboard" : "Copy email address"}
                </button>
              </div>

              <div className="contact-socials-group">
                <span className="direct-label">PROFESSIONAL PROFILES</span>
                <ul className="social-links-list">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/archanashaju"
                      target="_blank"
                      rel="noreferrer"
                      className="social-row-link"
                    >
                      <span>LinkedIn</span>
                      <span className="arrow-glyph">↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.behance.net/archanashaju"
                      target="_blank"
                      rel="noreferrer"
                      className="social-row-link"
                    >
                      <span>Behance</span>
                      <span className="arrow-glyph">↗</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/archanashaju"
                      target="_blank"
                      rel="noreferrer"
                      className="social-row-link"
                    >
                      <span>GitHub</span>
                      <span className="arrow-glyph">↗</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="contact-meta-card">
                <div className="meta-row">
                  <span>RESPONSE TIME</span>
                  <b>Within 24–48 hours</b>
                </div>
                <div className="meta-row">
                  <span>SERVICES</span>
                  <b>UI/UX, SaaS, Systems</b>
                </div>
                <div className="meta-row">
                  <span>COLLABORATION</span>
                  <b>Remote Worldwide</b>
                </div>
              </div>
            </div>
          </aside>

          {/* SECTION 03 — CONTACT FORM */}
          <div className="contact-form-column">
            <div className="contact-form-container">
              <div className="form-head-meta">
                <span className="form-mono-badge">COMMUNICATION DESK</span>
                <span className="form-step-badge">STEP 01/01</span>
              </div>

              {formStatus === "success" ? (
                <div className="form-feedback-card success">
                  <div className="feedback-badge">✓ MESSAGE DRAFTED</div>
                  <h3>Thank you, {name}!</h3>
                  <p>
                    Your message draft has been prepared and opened in your email client. If it did
                    not open automatically, you can send it directly to{" "}
                    <strong>archanashaju@gmail.com</strong>.
                  </p>
                  <button type="button" className="btn-editorial btn-primary" onClick={handleReset}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-editorial-form" onSubmit={handleSubmit} noValidate>
                  {errorMessage && (
                    <div className="form-error-banner" role="alert">
                      {errorMessage}
                    </div>
                  )}

                  <div className="form-field-group">
                    <label htmlFor="contact-name" className="field-label">
                      FULL NAME <span className="req">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="form-input"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-field-group">
                    <label htmlFor="contact-email" className="field-label">
                      EMAIL ADDRESS <span className="req">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="form-input"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field-group">
                    <label className="field-label">PROJECT TYPE / TOPIC</label>
                    <div className="project-type-selector" role="radiogroup">
                      {projectTypes.map((type) => (
                        <button
                          type="button"
                          key={type}
                          role="radio"
                          aria-checked={projectType === type}
                          className={`type-pill ${projectType === type ? "is-active" : ""}`}
                          onClick={() => setProjectType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-field-group">
                    <label htmlFor="contact-message" className="field-label">
                      MESSAGE <span className="req">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      className="form-textarea"
                      rows={5}
                      required
                      placeholder="Tell me about your project, goals, timeline, or idea..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className="form-foot-actions">
                    <p className="form-direct-note">
                      Submitting prepares a pre-filled email draft directly to{" "}
                      <code>archanashaju@gmail.com</code>.
                    </p>
                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="btn-editorial btn-primary btn-submit"
                    >
                      {formStatus === "submitting" ? (
                        <span>Preparing...</span>
                      ) : (
                        <>
                          Send Message <span>→</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — FINAL CONTACT CTA */}
      <section className="contact-closing-section page-container">
        <div className="contact-closing-box">
          <p className="contact-closing-line">Looking forward to hearing from you.</p>
          <div className="contact-closing-signoff">
            <span className="signoff-monogram">[a] [s]</span>
            <span className="signoff-name">Archana Shaju · UI/UX Designer</span>
          </div>
        </div>
      </section>
    </main>
  );
}
