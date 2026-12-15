import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface TinyBitsPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function TinyBitsPage({ onBack }: TinyBitsPageProps) {
  return (
    <main className="page-scroll flexshft-page tiny-bits-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°01</span>
          <span className="cs-meta-pill">TINY BITS OF LOVE</span>
          <span className="cs-meta-pill cs-meta-live">IOS &amp; ANDROID</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 01</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">RELATIONSHIP &amp; SHARED TREE MOBILE APP</span>
          </div>

          <h1 className="cs-hero-title">Tiny Bits of Love</h1>

          <p className="cs-hero-lead">
            A relationship-focused mobile application designed to help friends, couples, and loved
            ones build stronger, more meaningful connections—celebrating everyday moments and
            growing living Shared Trees together.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/tiny-bits-hero.png"
              alt="Tiny Bits of Love mobile screens showing Shared Tree, brand emblem, and in-app Shop"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="Grow your love, one tiny leaf at a time."
            leadStart="The motivation behind Tiny Bits of Love was to transform everyday relationship care into a "
            leadHighlight="living, interactive Shared Tree"
            leadEnd="—so friends, couples, and loved ones celebrate moments and stay connected through thoughtful affirmations."
            offsetBody="Through its Shared Tree concept, relationships grow as users exchange affirmations, celebrate milestones, and complete activities. Personalized avatars, customizable themes, achievements, smart reminders, premium memberships, and an in-app marketplace turn everyday care into lasting memories."
          />

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase" style={{ background: "#ffffff" }}>
              <img
                src="/projects/tiny-bits-screen-1.png"
                alt="Tiny Bits of Love web landing hero — Grow your Love, One tiny leaf at a time"
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to make intentional connection feel warm, visual, and rewarding."
            offsetBody="Instead of passive social feeds, the home screen summarizes relationship health into Thriving, Needs Care, and Wilting states—paired with smart reminders, virtual coin rewards, seasonal themes (Winter Wonderland, Enchanted Forest, Sakura Blossom), and an administration portal."
          />

          <EditorialPillars
            num="02"
            kicker="Mobile App Features & Ecosystem"
            items={[
              {
                idx: "01",
                title: "Shared Relationship Trees",
                description:
                  "Visualizes loved ones on a growing tree with Thriving, Needs Care, and Wilting cues.",
                tag: "Core Metaphor",
              },
              {
                idx: "02",
                title: "Affirmations & Milestones",
                description:
                  "Personalized affirmations, milestone tracking, and smart reminders to reconnect on time.",
                tag: "Daily Rituals",
              },
              {
                idx: "03",
                title: "Virtual Rewards & Marketplace",
                description:
                  "Earn coins from thoughtful interactions to unlock pets, fruits, avatars, and seasonal themes.",
                tag: "In-App Shop",
              },
              {
                idx: "04",
                title: "Premium & Admin Portal",
                description:
                  "Supports premium memberships, achievement systems, and a full web administration portal.",
                tag: "iOS & Android",
              },
            ]}
          />

          <section className="cs-brand-showcase-section page-container">
            <div className="cs-brand-grid-duo">
              <div className="cs-brand-card">
                <div className="tb-portrait-stage">
                  <img
                    src="/projects/tiny-bits-screen-2.png"
                    alt="Tiny Bits of Love mobile Home view with Shared Tree"
                    className="tb-portrait-img"
                  />
                </div>
                <div className="cs-card-caption">
                  <span>SHARED TREE DASHBOARD · 10 THRIVING · 6 NEEDS CARE</span>
                </div>
              </div>

              <div className="cs-brand-card">
                <div className="tb-portrait-stage">
                  <img
                    src="/projects/tiny-bits-screen-3.png"
                    alt="Tiny Bits of Love mobile Shop screen with seasonal themes"
                    className="tb-portrait-img"
                  />
                </div>
                <div className="cs-card-caption">
                  <span>IN-APP MARKETPLACE · PETS, FRUITS &amp; THEMES</span>
                </div>
              </div>
            </div>
          </section>

          {/* Shared Tree Mobile Mockup Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">03</span>
              <span>Interactive Prototype · Shared Tree Care</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/tiny-bits-tree-mockup.png"
                  alt="Tiny Bits of Love mobile Home screen showing Shared Relationship Tree, Thriving, Needs care, and Wilting states"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Thriving, Needs Care &amp; Wilting
                      </h4>
                      <p className="ed-pillar-desc">
                        Summarizes bond health at a glance and prompts intentional care before
                        connections fade.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Gamified Shop &amp; Themes
                      </h4>
                      <p className="ed-pillar-desc">
                        Coins earned from affirmations unlock pets, fruits, and seasonal tree
                        backdrops.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Memberships &amp; Admin Portal
                      </h4>
                      <p className="ed-pillar-desc">
                        Backed by an administration portal for marketplace items, achievements, and
                        reminders.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="iOS, Android, Web & Admin Portal"
            leftSecondary="Shared Trees · Affirmations · Marketplace"
            credits={[
              { num: "01", role: "Product", value: "Tiny Bits of Love" },
              { num: "02", role: "Platforms", value: "iOS & Android" },
              { num: "03", role: "Core Concept", value: "Shared Relationship Trees" },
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
            href="https://tinybits.app/"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Visit tinybits.app ↗
          </a>
          <a
            href="https://apps.apple.com/us/app/tiny-bits-of-love/id6757837595"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            iOS App ↗
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.tinybits"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Android App ↗
          </a>
          <a
            href="https://www.armia.com/portfolio/tiny-bits-of-love"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Armia Case Study ↗
          </a>
        </div>
        <p className="cs-footer-copy">
          Tiny Bits of Love · Relationship Mobile App · iOS &amp; Android
        </p>
      </footer>
    </main>
  );
}
