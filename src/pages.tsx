import { useEffect, useRef, useState } from "react";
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
    period: "2026",
    role: "UI/UX Designer · Armia Systems Inc",
    focus: "Responsive Mobile Apps & Web Dashboards",
    summary:
      "Gathered and evaluated user requirements with product managers and engineers to design responsive mobile apps, web dashboards, and management systems. Created wireframes, prototypes, user flows, and sitemaps in Figma, and troubleshot UX/responsiveness issues through iterative stakeholder reviews.",
  },
  {
    period: "2024 - 2025",
    role: "UI/UX Designer · OPEQ Infotech Solutions",
    focus: "CRM Dashboards & Responsive Interfaces",
    summary:
      "Gathered stakeholder requirements to design and optimize CRM dashboards and user workflows. Developed high-fidelity UI mockups and prototypes in Figma, conducted user testing and usability research, and maintained accessibility and style standards across live projects.",
  },
  {
    period: "2023",
    role: "UI/UX Designer Intern · Techmindz powered by NDZ",
    focus: "End-to-End UI & UX on Live Client Projects",
    summary:
      "Collaborated with product and engineering teams on live client projects across both UI and UX phases. Created storyboards, wireframes, prototypes, and user flows in Figma and Adobe XD, and conducted usability testing to improve design quality.",
  },
  {
    period: "2020 - 2023",
    role: "Computer Engineering · Met's School of Engineering, Mala",
    focus: "Technical & Engineering Foundation",
    summary:
      "Built a strong foundation in computer engineering, software systems, and problem-solving—bridging technical feasibility with human-centered product design.",
  },
];

export function AboutPage({
  onNavigate,
}: {
  onNavigate?: (route: string) => void;
} = {}) {
  const pageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const targets = root.querySelectorAll<HTMLElement>(".jj-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    let rafId = 0;
    const updateScrollEffects = () => {
      rafId = 0;
      const timeline = root.querySelector<HTMLElement>(".jj-timeline");
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.55;
        const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / rect.height));
        timeline.style.setProperty("--jj-progress", progress.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <main ref={pageRef} className="page-scroll about-page jj-about-page">
      {/* ====================================================================
          01. HERO: CENTERED INTRO + CIRCULAR PORTRAIT WITH FLOATING PILLS
          ==================================================================== */}
      <section className="jj-hero page-container" aria-labelledby="jj-hero-title">
        <div className="jj-hero-kicker">
          <span className="jj-green-dot" aria-hidden="true" />
          <span>ABOUT · ARCHANA SHAJU</span>
        </div>

        <h1 id="jj-hero-title" className="jj-hero-headline">
          Hey! Thanks for stopping by
        </h1>

        <p className="jj-hero-subtitle">
          3+ years of practice turning complex ideas into simple, intuitive interfaces.
          <br />
          Bridging user empathy, scalable design systems, and AI-assisted frontend craft.
        </p>

        <div className="jj-avatar-stage">
          <div className="jj-avatar-glow" aria-hidden="true" />

          <span className="jj-float-pill jj-pill-yellow">3+ Years UI/UX</span>
          <span className="jj-float-pill jj-pill-purple">SaaS &amp; Mobile</span>
          <span className="jj-float-pill jj-pill-pink">Design Systems</span>
          <span className="jj-float-pill jj-pill-blue">AI &amp; Vibe Coding</span>

          <div className="jj-avatar-ring">
            <img
              src="/archana.jpg"
              alt="Archana Shaju — UI/UX Designer"
              className="jj-avatar-img"
            />
          </div>
          <span className="jj-avatar-name-tag">Hii 👋</span>
        </div>
      </section>

      {/* ====================================================================
          02. MY JOURNEY TO DESIGN (ALTERNATING CENTER-LINE TIMELINE)
          ==================================================================== */}
      <section className="jj-journey page-container" aria-labelledby="jj-journey-title">
        <h2 id="jj-journey-title" className="jj-journey-heading">
          MY JOURNEY TO DESIGN
        </h2>

        <div className="jj-timeline">
          <div className="jj-timeline-line" aria-hidden="true" />
          <div className="jj-timeline-progress" aria-hidden="true" />

          {journeyMilestones.map((m, i) => {
            const isRight = i % 2 === 0;
            return (
              <article
                key={i}
                className={`jj-timeline-item jj-reveal ${isRight ? "is-right" : "is-left"}`}
              >
                <span className="jj-timeline-dot" aria-hidden="true" />
                <div className="jj-timeline-card">
                  <span className="jj-timeline-num">
                    0{i + 1} · {m.period}
                  </span>
                  <h3 className="jj-timeline-title">{m.role.toUpperCase()}</h3>
                  <p className="jj-timeline-focus">{m.focus}</p>
                  <p className="jj-timeline-desc">{m.summary}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          03. DESIGN PROCESS (3-CARD DARK GRID)
          ==================================================================== */}
      <section className="jj-process page-container" aria-labelledby="jj-process-title">
        <div className="jj-process-head">
          <div className="jj-hero-kicker jj-hero-kicker--left">
            <span className="jj-green-dot" aria-hidden="true" />
            <span>METHODOLOGY</span>
          </div>
          <h2 id="jj-process-title" className="jj-process-title">
            Design Process
          </h2>
          <p className="jj-process-subtitle">
            Every project is different, but my approach follows a thoughtful methodology that turns
            user insights into intuitive, scalable digital experiences.
          </p>
        </div>

        <div className="jj-process-cards">
          {designProcessStages.slice(0, 3).map((stage, idx) => {
            const toneClass = idx === 0 ? "is-green" : idx === 1 ? "is-blue" : "is-amber";
            return (
              <article className="jj-process-card jj-reveal" key={stage.num}>
                <div className={`jj-process-icon ${toneClass}`} aria-hidden="true">
                  {idx === 0 && (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="9" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  )}
                  {idx === 1 && (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 19l7-7 3 3-7 7-3-3z" />
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                      <path d="M2 2l7.586 7.586" />
                    </svg>
                  )}
                  {idx === 2 && (
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="9" y="3" width="6" height="5" rx="1" />
                      <rect x="3" y="16" width="6" height="5" rx="1" />
                      <rect x="15" y="16" width="6" height="5" rx="1" />
                      <path d="M12 8v4" />
                      <path d="M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
                    </svg>
                  )}
                </div>
                <h3 className="jj-process-card-title">{stage.title}</h3>
                <p className="jj-process-card-desc">{stage.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          04. LET'S COLLABORATE! (OVERSIZED DARK CTA)
          ==================================================================== */}
      <section className="jj-collab jj-reveal page-container" aria-labelledby="jj-collab-title">
        <h2 id="jj-collab-title" className="jj-collab-title">
          <span className="jj-collab-top">Let&apos;s</span>
          <span className="jj-collab-bottom">Collaborate!</span>
        </h2>

        <div className="jj-collab-actions">
          <button
            type="button"
            className="jj-btn jj-btn-primary"
            onClick={() => onNavigate?.("contact")}
          >
            Let&apos;s Talk <span>→</span>
          </button>
          <button
            type="button"
            className="jj-btn jj-btn-ghost"
            onClick={() => onNavigate?.("works")}
          >
            View Selected Work <span>↗</span>
          </button>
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
    navigator.clipboard?.writeText("archanashaju89@gmail.com").then(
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
    const mailtoUrl = `mailto:archanashaju89@gmail.com?subject=${encodeURIComponent(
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
                  href="mailto:archanashaju89@gmail.com"
                  className="direct-email-link"
                  title="Send email to Archana"
                >
                  archanashaju89@gmail.com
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
                    <strong>archanashaju89@gmail.com</strong>.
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
                      <code>archanashaju89@gmail.com</code>.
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
