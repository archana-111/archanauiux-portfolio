import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface FaradPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function FaradPage({ onBack }: FaradPageProps) {
  return (
    <main className="page-scroll flexshft-page farad-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°04</span>
          <span className="cs-meta-pill">FARAD CONNECT (FTG)</span>
          <span className="cs-meta-pill cs-meta-live">IOS FINTECH · 2025</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 04</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">iOS DIGITAL WALLET &amp; REWARDS FINTECH PLATFORM</span>
          </div>

          <h1 className="cs-hero-title">Farad Connect (FTG)</h1>

          <p className="cs-hero-lead">
            An iOS-first digital wallet and fintech ecosystem designed for managing FTG digital
            tokens and fiat currency—unifying balance clarity, frictionless send/receive flows,
            multi-provider deposit and withdrawal pipelines, and Energy Tree rewards progression.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/farad-1.png"
              alt="Farad Connect (FTG) iOS Digital Wallet & Token Management mobile showcase"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="A digital finance experience built around trust and connection."
            leadStart="The motivation behind Farad Connect was to remove the friction between "
            leadHighlight="FTG digital tokens and everyday fiat liquidity"
            leadEnd="—replacing intimidating crypto jargon with instant balance clarity, transparent withdrawal fees, and biometric security."
            offsetBody="Consumer fintech research showed that users prioritize predictable confirmations, clear cash-out pipelines, and tangible retention incentives. We structured the app around five touchpoints: Home (Send, Receive, Deposit, Withdraw), Points & Energy Tree, Invite & QR, Notifications, and Premium/Lite tiers."
          />

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase">
              <img
                src="/projects/farad-3.png"
                alt="Farad Connect Activity History — Tokens and Wallet filters"
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to reduce complex financial actions into calm, unambiguous flows."
            offsetBody="Crafted with deep-navy surfaces (#0B1223), electric teal accents (#2DD4BF), linear icons, and strict Apple Human Interface Guidelines—pairing tactile Face ID and PIN confirmations with multi-provider cash-out rails (Cash App, Venmo, Wise, and ACH)."
          />

          <EditorialPillars
            num="02"
            kicker="Architecture & Key Contributions"
            items={[
              {
                idx: "01",
                title: "Dual-Asset Wallet Interface",
                description:
                  "Unifies FTG token and fiat balances on one Home dock with Send, Receive, Deposit, and Withdraw.",
                tag: "iOS HIG",
              },
              {
                idx: "02",
                title: "Multi-Provider Cash-Out Rails",
                description:
                  "End-to-end withdrawal pipelines supporting Cash App, Venmo, Wise, and bank ACH transfers.",
                tag: "4+ Gateways",
              },
              {
                idx: "03",
                title: "Points & Energy Tree Rewards",
                description:
                  "Gamified daily progression and referral QR loops that boost retention without cluttering payments.",
                tag: "Gamification",
              },
              {
                idx: "04",
                title: "Biometric & PIN Guard",
                description:
                  "Face ID authentication, transaction PIN confirmation, and clear non-reversible transfer warnings.",
                tag: "Zero Ambiguity",
              },
            ]}
          />

          <section className="cs-brand-showcase-section page-container">
            <div className="cs-brand-grid-duo">
              <div className="cs-brand-card">
                <img
                  src="/projects/farad-2.png"
                  alt="Farad Connect Visual System & Withdraw Funds Venmo screen"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>VISUAL SYSTEM · TRUST, CONNECTION &amp; VENMO CASH-OUT</span>
                </div>
              </div>

              <div className="cs-brand-card">
                <img
                  src="/projects/farad-4.png"
                  alt="Farad Connect Color Palette — Deep Navy, Classic Navy, Electric Teal, Slate Teal"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>COLOR ARCHITECTURE · NAVY, TEAL &amp; STATE TOKENS</span>
                </div>
              </div>
            </div>

            <div className="cs-mockup-showcase" style={{ marginTop: "24px", marginBottom: 0 }}>
              <img
                src="/projects/farad-5.png"
                alt="Farad Connect Send FTG Token & Withdraw Funds dual screen showcase"
                className="cs-showcase-img"
              />
            </div>
          </section>

          {/* Dual-Asset Mobile Mockup Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">03</span>
              <span>Interactive Prototype · Dual-Asset Wallet</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/farad-wallet-mockup.png"
                  alt="Farad Connect (FTG) mobile wallet showing FTG Token Balance, My Wallet, Deposit, Withdraw, and Recent Activity"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Dual-Asset Send &amp; Receive
                      </h4>
                      <p className="ed-pillar-desc">
                        Manage FTG tokens and fiat balances together with QR scanning and recent
                        contact chips.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Multi-Provider Cash-Out
                      </h4>
                      <p className="ed-pillar-desc">
                        Direct payout pipelines to Cash App, Venmo, Wise, and ACH with weekly limit
                        visibility.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Predictable Trust
                      </h4>
                      <p className="ed-pillar-desc">
                        Every financial action feels instantaneous, unambiguous, and securely
                        confirmed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="iOS Digital Wallet (Apple HIG)"
            leftSecondary="Figma · Fintech UX · Design Tokens"
            credits={[
              { num: "01", role: "Role", value: "Lead UI/UX Designer" },
              { num: "02", role: "Client", value: "Farad Connect / FTG" },
              { num: "03", role: "Deliverables", value: "iOS App, Design System & Flows" },
              { num: "04", role: "Year", value: "2025" },
            ]}
          />
      {/* Footer Navigation */}
      <footer className="cs-footer page-container">
        <button className="cs-footer-back" onClick={onBack}>
          ← Return to All Projects
        </button>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <a
            href="https://tonyuiux.vercel.app/projects/farad-connect"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Original Case Study ↗
          </a>
        </div>
        <p className="cs-footer-copy">
          Farad Connect (FTG) · iOS Digital Wallet &amp; Rewards Fintech · 2025
        </p>
      </footer>
    </main>
  );
}
