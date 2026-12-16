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

const whatIDoItems = [
  {
    num: "/01",
    title: "Product & UI/UX Design",
    description:
      "Designing end-to-end web, mobile, and SaaS experiences—from user research and information architecture to polished, intuitive interfaces.",
  },
  {
    num: "/02",
    title: "AI-Assisted Design",
    description:
      "Accelerating ideation, wireframing, and layout exploration with AI design workflows including Figma AI, UX Pilot, and Stitch.",
  },
  {
    num: "/03",
    title: "Design Systems & Prototypes",
    description:
      "Building scalable component libraries, design tokens, and interactive prototypes that bridge visual craft with engineering handoff.",
  },
  {
    num: "/04",
    title: "Frontend Dev by Vibe Coding",
    description:
      "Bringing static concepts to life as responsive, interactive frontend experiences through vibe coding and modern web technologies.",
  },
];

const skillsAndTools = {
  skills: [
    "User Research & Flows",
    "Information Architecture",
    "Wireframing & Ideation",
    "UI & Visual Design",
    "Design Systems & Tokens",
    "Interactive Prototyping",
    "AI-Assisted UI/UX",
    "Frontend Dev (Vibe Coding)",
  ],
  tools: [
    "Figma",
    "Figma AI",
    "UX Pilot",
    "Stitch",
    "Adobe XD",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "React & Tailwind CSS",
  ],
};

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

function ToolIcon({ name }: { name: string }) {
  switch (name) {
    case "Figma":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#F24E1E" d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" />
          <path fill="#FF7262" d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" />
          <path fill="#A259FF" d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" />
          <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
          <path fill="#0ACF83" d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" />
        </svg>
      );
    case "Figma AI":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#A259FF" d="M8.5 4h3.5v5.5H8.5a2.75 2.75 0 1 1 0-5.5Z" />
          <path fill="#FF7262" d="M12 4h3.5a2.75 2.75 0 1 1 0 5.5H12V4Z" />
          <path fill="#1ABCFE" d="M8.5 9.5H12V15H8.5a2.75 2.75 0 1 1 0-5.5Z" />
          <path fill="#0ACF83" d="M8.5 15H12v2.75A2.75 2.75 0 1 1 8.5 15Z" />
          <path
            fill="#FACC15"
            d="M17.5 11.5 18.4 13.6 20.5 14.5 18.4 15.4 17.5 17.5 16.6 15.4 14.5 14.5 16.6 13.6Z"
          />
        </svg>
      );
    case "UX Pilot":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#4F46E5" />
          <path
            d="M12 6.5 13.8 10.7 18 12.5 13.8 14.3 12 18.5 10.2 14.3 6 12.5 10.2 10.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Stitch":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#10B981" />
          <path
            d="M7.5 14.5c2-4 3.5-4 4.5 0s2.5 4 4.5 0"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="7.5" cy="9.5" r="1.4" fill="#FFFFFF" />
          <circle cx="16.5" cy="9.5" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case "Adobe XD":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#470137" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#FF61F6"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            Xd
          </text>
        </svg>
      );
    case "Adobe Photoshop":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#001E36" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            Ps
          </text>
        </svg>
      );
    case "Adobe Illustrator":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#330000" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#FF9A00"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
          >
            Ai
          </text>
        </svg>
      );
    case "React & Tailwind CSS":
      return (
        <svg className="tool-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#38BDF8" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#38BDF8"
            strokeWidth="1.4"
          />
        </svg>
      );
    default:
      return <span className="tool-bullet" />;
  }
}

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

      {/* What I Do Section */}
      <section className="clone-value-section page-container" aria-labelledby="clone-whatido-title">
        <div className="clone-value-header jj-reveal">
          <div className="value-header-left">
            <span className="bullet-kicker">• What I Do</span>
            <h2 id="clone-whatido-title" className="clone-value-title">
              What I Do
            </h2>
          </div>
          <div className="value-header-right">
            <p className="value-subnote">
              From early discovery to AI-assisted exploration and interactive frontend builds.
            </p>
          </div>
        </div>

        <div className="whatido-list" role="list">
          {whatIDoItems.map((item, idx) => (
            <div className="whatido-row jj-reveal" key={item.num} role="listitem">
              <div className="whatido-content">
                <h3 className="whatido-title">{item.title}</h3>
                <p className="whatido-desc">{item.description}</p>
              </div>
              <span className="whatido-num">({String(idx + 1).padStart(2, "0")})</span>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Tools Section */}
      <section className="clone-toolkit-section page-container" aria-labelledby="clone-skills-tools-title">
        <div className="toolkit-editorial-head jj-reveal">
          <span className="bullet-kicker">• Stack</span>
          <h2 id="clone-skills-tools-title" className="toolkit-editorial-title">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="clone-toolkit-grid">
          <div className="toolkit-card-col jj-reveal">
            <h3 className="toolkit-group-label">SKILLS</h3>
            <div className="toolkit-skills-tags">
              {skillsAndTools.skills.map((skill) => (
                <span className="skill-badge" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="toolkit-card-col jj-reveal">
            <h3 className="toolkit-group-label">TOOLS</h3>
            <div className="toolkit-tools-list">
              {skillsAndTools.tools.map((tool) => (
                <div className="toolkit-tool-item" key={tool}>
                  <ToolIcon name={tool} />
                  <span className="tool-title">{tool}</span>
                </div>
              ))}
            </div>
          </div>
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
              className="experiment jj-reveal"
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
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const copyEmail = () => {
    navigator.clipboard?.writeText("archanashaju89@gmail.com").then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {}
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    const mailSubject = subject.trim()
      ? `${subject.trim()} — from ${name.trim()}`
      : `Project Inquiry from ${name.trim()}`;
    const body = `Hi Archana,\n\n${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`;
    window.location.href = `mailto:archanashaju89@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <main className="page-scroll contact-page jj-contact-page">
      <section className="jj-contact-wrap page-container jj-contact-split" aria-labelledby="jj-contact-title">
        <div className="jj-contact-left jj-reveal">
          <div>
            <h1 id="jj-contact-title" className="jj-contact-headline">
              Let’s build something worth shipping.
            </h1>
            <p className="jj-contact-sub">
              Briefs, collaborations, or a quick question — drop a note. I read everything and
              usually reply within a couple of working days.
            </p>

            <div className="jj-contact-email-row">
              <a href="mailto:archanashaju89@gmail.com" className="jj-contact-email">
                archanashaju89@gmail.com ↗
              </a>
              <button
                type="button"
                className="jj-contact-copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="jj-contact-social">
            <h2 className="jj-contact-social-label">Social:</h2>
            <div className="jj-contact-social-grid">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://www.behance.net" target="_blank" rel="noreferrer">
                Behance
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noreferrer">
                Dribbble
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href="mailto:archanashaju89@gmail.com">Email</a>
              <button type="button" className="jj-contact-nav-link" onClick={() => onNavigate?.("works")}>
                Selected Work →
              </button>
            </div>
          </div>
        </div>

        <div className="jj-contact-right jj-line-form-wrap jj-reveal">
          {sent ? (
            <div className="form-feedback-card success">
              <div className="feedback-badge">✓ MESSAGE READY</div>
              <h3>Thank you, {name}!</h3>
              <p>
                Your email draft has been opened. You can also reach me directly at{" "}
                <strong>archanashaju89@gmail.com</strong>.
              </p>
              <button
                type="button"
                className="btn-editorial btn-primary"
                onClick={() => {
                  setName("");
                  setEmail("");
                  setSubject("");
                  setMessage("");
                  setSent(false);
                }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form className="jj-line-form" onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="form-error-banner" role="alert">
                  {error}
                </div>
              )}
              <div className="jj-line-row-2">
                <div className="jj-line-field">
                  <label htmlFor="jj-contact-name" className="jj-line-label">
                    NAME
                  </label>
                  <input
                    id="jj-contact-name"
                    type="text"
                    className="jj-line-input"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="jj-line-field">
                  <label htmlFor="jj-contact-email" className="jj-line-label">
                    EMAIL
                  </label>
                  <input
                    id="jj-contact-email"
                    type="email"
                    className="jj-line-input"
                    placeholder="you@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="jj-line-field">
                <label htmlFor="jj-contact-subject" className="jj-line-label">
                  SUBJECT
                </label>
                <input
                  id="jj-contact-subject"
                  type="text"
                  className="jj-line-input"
                  placeholder="What's it about?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="jj-line-field">
                <label htmlFor="jj-contact-message" className="jj-line-label">
                  MESSAGE
                </label>
                <textarea
                  id="jj-contact-message"
                  className="jj-line-input jj-line-textarea"
                  rows={4}
                  placeholder="Tell me a bit about the project, timeline, or anything useful."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="jj-line-actions">
                <button type="submit" className="jj-line-submit">
                  Send message
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
