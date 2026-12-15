import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface UcollabitPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function UcollabitPage({ onBack }: UcollabitPageProps) {
  return (
    <main className="page-scroll flexshft-page ucollabit-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°06</span>
          <span className="cs-meta-pill">UCOLLABIT</span>
          <span className="cs-meta-pill cs-meta-live">CREATIVE NETWORK · AI</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 06</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">CREATIVE NETWORKING &amp; AI COLLABORATION PLATFORM</span>
          </div>

          <h1 className="cs-hero-title">uCollabit</h1>

          <p className="cs-hero-lead">
            A mobile-first creative networking and collaboration platform built for artists,
            designers, musicians, filmmakers, writers, and creative studios—blending social
            discovery with AI-driven matchmaking and Creative DNA timelines.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/ucollabit.jpg"
              alt="uCollabit mobile screens showing Collaborate feed, Welcome screen, and Creative DNA"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="Where social interaction meets structured creative partnerships."
            leadStart="The motivation behind uCollabit was to help artists, musicians, filmmakers, and designers move from "
            leadHighlight="passive social feeds to intentional collaboration"
            leadEnd="—powered by AI-driven matchmaking based on shared interests and creative titles."
            offsetBody="Users register with quick social logins, choose a creative title and hashtags, and build rich profiles with bios, media, and optional intro videos. A dual-feed system separates Collaborate partner calls (Volunteer, Feedback, Network, Money, Ideas) from Community inspiration."
          />

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase" style={{ background: "#ffffff" }}>
              <img
                src="/projects/ucollabit-hero.png"
                alt="uCollabit tri-phone interface showcase"
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to make finding the right creative collaborator effortless."
            offsetBody="We combined AI-assisted group member recommendations (scored by group name, interests, and title relevance), a chronological Creative DNA career timeline, horizontal scroll group navigation, direct media messaging, and an admin web console for moderation and campaigns."
          />

          <EditorialPillars
            num="02"
            kicker="Mobile App Features & System"
            items={[
              {
                idx: "01",
                title: "Dual-Feed Discovery",
                description:
                  "Separates Collaborate intent calls (Volunteer, Feedback, Network, Money, Ideas) from Community posts.",
                tag: "5 Intents",
              },
              {
                idx: "02",
                title: "AI Matchmaking & Groups",
                description:
                  "Recommends connections and group members based on interests, hashtags, and creative titles.",
                tag: "AI Assisted",
              },
              {
                idx: "03",
                title: "Creative DNA Timeline",
                description:
                  "Rich profiles featuring bios, media showcases, intro videos, and career milestone timelines.",
                tag: "Journey + DNA",
              },
              {
                idx: "04",
                title: "Direct Media Messaging & Console",
                description:
                  "Horizontal group navigation and media-rich DMs backed by an admin moderation console.",
                tag: "iOS & Android",
              },
            ]}
          />

          <section className="cs-brand-showcase-section page-container">
            <div className="cs-brand-grid-duo">
              <div className="cs-brand-card">
                <div className="uc-portrait-stage">
                  <img
                    src="/projects/ucollabit-screen-1.png"
                    alt="uCollabit Network screen with Photographers, Musicians, Designers, Writers"
                    className="tb-portrait-img"
                  />
                </div>
                <div className="cs-card-caption">
                  <span>NETWORK · HORIZONTAL GROUPS &amp; 34 CONNECTIONS</span>
                </div>
              </div>

              <div className="cs-brand-card">
                <div className="uc-portrait-stage">
                  <img
                    src="/projects/ucollabit-screen-2.png"
                    alt="uCollabit Welcome onboarding screen"
                    className="tb-portrait-img"
                  />
                </div>
                <div className="cs-card-caption">
                  <span>WELCOME · PHONE &amp; SOCIAL AUTHENTICATION</span>
                </div>
              </div>
            </div>
          </section>

          {/* Dual-Feed Mobile Mockup Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">03</span>
              <span>Interactive Prototype · Dual-Feed &amp; AI Matchmaking</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/ucollabit-feed-mockup.png"
                  alt="uCollabit mobile interface showing All, Collaborate, and Community feeds with Collab cards"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Intent-Based Collaborate Calls
                      </h4>
                      <p className="ed-pillar-desc">
                        Creators tag posts with Volunteer, Feedback, Network, Money, or Ideas to cut
                        out vague outreach.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        AI Group Recommendations
                      </h4>
                      <p className="ed-pillar-desc">
                        Scores group names, interests, and titles to suggest ideal studio partners.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Creative DNA &amp; Admin Console
                      </h4>
                      <p className="ed-pillar-desc">
                        Pairs milestone timelines and intro videos with web moderation for users and
                        campaigns.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="iOS, Android & Admin Web Console"
            leftSecondary="AI Matchmaking · Dual Feed · Creative DNA"
            credits={[
              { num: "01", role: "Platform", value: "uCollabit" },
              { num: "02", role: "Audience", value: "Artists, Musicians, Filmmakers" },
              { num: "03", role: "Core Engine", value: "AI Matchmaking & Dual Feed" },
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
            href="https://www.ucollabit.com/"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Visit ucollabit.com ↗
          </a>
          <a
            href="https://www.armia.com/portfolio/ucollabit"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Armia Case Study ↗
          </a>
        </div>
        <p className="cs-footer-copy">
          uCollabit · Creative Networking &amp; AI Collaboration Platform
        </p>
      </footer>
    </main>
  );
}
