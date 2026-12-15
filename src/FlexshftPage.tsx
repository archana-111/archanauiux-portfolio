import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface FlexshftPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function FlexshftPage({ onBack }: FlexshftPageProps) {
  return (
    <main className="page-scroll flexshft-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°03</span>
          <span className="cs-meta-pill">FLEXSHFT</span>
          <span className="cs-meta-pill cs-meta-live">SHIPPED 2025</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 03</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">ON-DEMAND SHIFT WORKFORCE ECOSYSTEM</span>
          </div>

          <h1 className="cs-hero-title">FLEXSHFT</h1>

          <p className="cs-hero-lead">
            An intelligent mobile marketplace connecting verified hourly talent with hospitality,
            healthcare, and retail venues in real time—replacing 48-hour agency delays with
            15-minute dispatching and instant payroll.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/flexshft.jpg"
              alt="FLEXSHFT hero mobile application mockup"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="Reinventing flexible hourly work with real-time clarity."
            leadStart="The motivation behind FLEXSHFT was to replace "
            leadHighlight="slow 48-hour staffing agency chains"
            leadEnd=" with an instant liquidity engine—connecting verified workers and hospitality venues in under 15 minutes."
            offsetBody="Traditional temporary staffing costs venues 40% commissions while forcing hourly workers to wait up to 21 days for wages. Our design pairs verified talent credentials with proximity-based matching, transparent upfront pay breakdowns, and same-day Open Banking settlement."
          />

          {/* Mobile Suite Showcase */}
          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase">
              <img
                src="/projects/flexshft-lineup.png"
                alt="FLEXSHFT 4-screen perspective device lineup"
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to make shift claiming, on-site check-in, and same-day pay effortless."
            offsetBody="We structured the mobile experience around four core touchpoints—encrypted Shift Messages, live Shift Tickets with dress-code and door-pin briefings, a visual Flexes Portfolio for verified proof of work, and a weekly availability matrix with one-tap Holiday Mode."
          />

          <EditorialPillars
            num="02"
            kicker="Core System & Dispatch Loop"
            items={[
              {
                idx: "01",
                title: "Algorithmic Proximity Dispatch",
                description:
                  "Matches verified workers within walking or cycling radius in under 15 minutes with zero bidding wars.",
                tag: "14.2m Fill Time",
              },
              {
                idx: "02",
                title: "Live Ticket & Geofence Check-In",
                description:
                  "Encrypted venue threads deliver uniform specs and staff door pins while BLE beacons automate clock-in.",
                tag: "98.6% On-Time",
              },
              {
                idx: "03",
                title: "Verified Worker Passport",
                description:
                  "Biometric verification, video intros, and repeat booking history give managers instant hiring confidence.",
                tag: "Two-Way Trust",
              },
              {
                idx: "04",
                title: "Escrow & 180-Second Payouts",
                description:
                  "Employer deposits are secured upfront so digital timesheet sign-off triggers direct Open Banking settlement.",
                tag: "£4.8M+ Disbursed",
              },
            ]}
          />

          {/* Chat Feature + Brand Grid */}
          <section className="cs-chat-feature-section page-container">
            <div className="cs-chat-grid">
              <div className="cs-chat-visual">
                <img
                  src="/projects/flexshft-chat-detail.png"
                  alt="Lumière Lounge active shift communication detail"
                  className="cs-chat-img"
                />
              </div>

              <div className="cs-chat-copy">
                <div className="ed-kicker-row" style={{ marginBottom: "12px" }}>
                  <span className="ed-num">03</span>
                  <span>Live Ticket Protocol</span>
                </div>
                <h2 className="ed-display" style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: "12px" }}>
                  Real-time coordination on the floor.
                </h2>
                <p className="cs-chat-lead">
                  Venue supervisors share entrance pin locations, dress codes, and shift updates
                  directly inside an encrypted shift thread backed by automated BLE clock-in.
                </p>
              </div>
            </div>
          </section>

          <section className="cs-brand-showcase-section page-container">
            <div className="cs-brand-grid-duo">
              <div className="cs-brand-card">
                <img
                  src="/projects/flexshft-brand-photo.png"
                  alt="FLEXSHFT brandmark in modern workspace"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>GLASSMORPHIC LOGOTYPE &amp; BRAND SYSTEM</span>
                </div>
              </div>

              <div className="cs-brand-card">
                <img
                  src="/projects/flexshft-logo-grid.png"
                  alt="FLEXSHFT logo construction grid and iOS app icon"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>VECTOR CONSTRUCTION &amp; APP ICON SQUIRCLE</span>
                </div>
              </div>
            </div>
          </section>

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase">
              <img
                src="/projects/flexshft-dual-phones.png"
                alt="FLEXSHFT Dual iPhone view: Worker Passport and Best Matches feed"
                className="cs-showcase-img"
              />
            </div>
          </section>

          {/* Worker Passport Mobile Mockup Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">04</span>
              <span>Interactive Prototype · Shift Dispatch Engine</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/flexshft-profile-mockup.png"
                  alt="FLEXSHFT Verified Worker Passport mobile interface showing Sophie Turner profile, video intro, attendance stats, and Flexes"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Algorithmic Proximity Scoring
                      </h4>
                      <p className="ed-pillar-desc">
                        Shifts prioritize workers within walking or cycling radius, cutting commute
                        uncertainty.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Guaranteed Escrow Settlement
                      </h4>
                      <p className="ed-pillar-desc">
                        Employer deposit is secured upfront so checkout sign-off settles in 180
                        seconds.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Two-Way Trust Rating
                      </h4>
                      <p className="ed-pillar-desc">
                        Venues and workers rate punctuality and workplace safety after every shift.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="iOS, Android & Employer Console"
            leftSecondary="14 Weeks · Concept to Production · 4.9★ Rating"
            credits={[
              { num: "01", role: "Client", value: "Flexshft UK Ltd" },
              { num: "02", role: "Scope", value: "UI/UX, Mobile & Design System" },
              { num: "03", role: "Impact", value: "14.2m Avg Shift Fill Time" },
              { num: "04", role: "Collaboration", value: "w/ J. Berry · 2025" },
            ]}
          />
      {/* Footer Navigation */}
      <footer className="cs-footer page-container">
        <button className="cs-footer-back" onClick={onBack}>
          ← Return to All Projects
        </button>
        <p className="cs-footer-copy">FLEXSHFT · On-Demand Shift Workforce Ecosystem · 2025</p>
      </footer>
    </main>
  );
}
