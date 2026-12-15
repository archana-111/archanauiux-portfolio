import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface HeedsPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function HeedsPage({ onBack }: HeedsPageProps) {
  return (
    <main className="page-scroll flexshft-page heeds-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°05</span>
          <span className="cs-meta-pill">HEEDS</span>
          <span className="cs-meta-pill cs-meta-live">HEALTHCARE · 2024</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 05</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">CARE STAFF MANAGEMENT PLATFORM</span>
          </div>

          <h1 className="cs-hero-title">Heeds</h1>

          <p className="cs-hero-lead">
            Efficient Care Management and Staff Coordination — a multi-platform application
            designed to streamline care staff and care home management by connecting clients, care
            homes, and carers in one seamless workflow.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/heeds.jpg"
              alt="Heeds Care Staff Management Platform mobile hero showcase"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="Efficient care management and staff coordination."
            leadStart="The motivation behind Heeds was to connect "
            leadHighlight="clients, care homes, and care staff"
            leadEnd=" in one multi-platform system—replacing fragmented spreadsheets with clear staff allocation, scheduling, and real-time communication."
            offsetBody="Care facilities and staffing teams often lose hours juggling manual rosters and unverified shift updates. Our design unifies mobile staff onboarding, visual assignment completion charts, ongoing shift tables, and a CRM workforce overview."
          />

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase" style={{ background: "#ffffff" }}>
              <img
                src="/projects/heeds-overview.jpg"
                alt="Heeds mobile onboarding and shift assignments analytics"
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to give care coordinators instant visibility across homes, clients, and carers."
            offsetBody="The CRM and mobile interface summarize total clients, active care homes, and available carers upfront—paired with completed vs. pending assignment charts, department distribution breakdowns, and scannable ongoing shift schedules."
          />

          <EditorialPillars
            num="02"
            kicker="Core Workflows & CRM Capabilities"
            items={[
              {
                idx: "01",
                title: "Care Staff Allocation",
                description:
                  "Matches qualified carers to care homes by specialty and real-time availability.",
                tag: "Specialty Match",
              },
              {
                idx: "02",
                title: "Assignments & Shift Tracking",
                description:
                  "Visualizes completed vs. pending assignments alongside ongoing shift tables.",
                tag: "Live Roster",
              },
              {
                idx: "03",
                title: "Workforce & Client CRM",
                description:
                  "Summarizes total clients (500+), active care homes (200+), and available carers (100+).",
                tag: "Multi-Facility",
              },
              {
                idx: "04",
                title: "Real-Time Communication",
                description:
                  "Keeps care home administrators and staff synchronized on schedule updates and handovers.",
                tag: "Instant Sync",
              },
            ]}
          />

          {/* Care Shift Coordinator Mobile Mockup Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">03</span>
              <span>Interactive Prototype · Care Shift Coordinator</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/heeds-coordinator-mockup.png"
                  alt="Heeds mobile CRM dashboard showing Total clients, Total Homes, Total carer, Assignments chart, and Ongoing shifts"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Workforce &amp; Client Overview
                      </h4>
                      <p className="ed-pillar-desc">
                        Summarizes total clients, active care homes, and available carers at a
                        glance.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Completed vs. Pending Analytics
                      </h4>
                      <p className="ed-pillar-desc">
                        Tracks shift completion and department client distribution across care
                        homes.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Carer Specialty Resources
                      </h4>
                      <p className="ed-pillar-desc">
                        Categorizes carers by specialty so every facility receives qualified support
                        on time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="Multi-Platform Mobile & CRM Dashboard"
            leftSecondary="Healthcare · Research · UI · UX"
            credits={[
              { num: "01", role: "Designed By", value: "Archana Shaju" },
              { num: "02", role: "Industry", value: "Healthcare" },
              { num: "03", role: "Project", value: "Care Staff Management" },
              { num: "04", role: "Year", value: "2024" },
            ]}
          />
      {/* Footer Navigation */}
      <footer className="cs-footer page-container">
        <button className="cs-footer-back" onClick={onBack}>
          ← Return to All Projects
        </button>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href="https://www.behance.net/gallery/237211549/Care-Staff-Management-Platform"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            View Behance Case Study ↗
          </a>
        </div>
        <p className="cs-footer-copy">
          Heeds · Care Staff Management Platform · Designed by Archana Shaju
        </p>
      </footer>
    </main>
  );
}
