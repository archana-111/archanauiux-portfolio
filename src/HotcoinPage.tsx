import {
  EditorialCredits,
  EditorialGoal,
  EditorialMotive,
  EditorialPillars,
} from "./CaseStudyEditorial";

interface HotcoinPageProps {
  onBack: () => void;
  onNavigate?: (route: string) => void;
}

export function HotcoinPage({ onBack }: HotcoinPageProps) {
  return (
    <main className="page-scroll flexshft-page hotcoin-page">
      {/* Top Floating Navigation Header */}
      <nav className="cs-topbar page-container" aria-label="Case Study Navigation">
        <button className="cs-back-btn" onClick={onBack}>
          <span className="cs-back-arrow">←</span>
          <span>Back to All Projects</span>
        </button>

        <div className="cs-topbar-meta">
          <span className="cs-meta-pill">CASE STUDY N°02</span>
          <span className="cs-meta-pill">HOTCOIN</span>
          <span className="cs-meta-pill cs-meta-live">WEB3 · 2025</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="cs-hero-dark-block">
        <div className="page-container cs-hero-inner">
          <div className="cs-hero-kicker">
            <span className="kicker-tag">CASE STUDY :: 02</span>
            <span className="kicker-dot">•</span>
            <span className="kicker-client">UNIVERSAL DIGITAL TOKEN PLATFORM</span>
          </div>

          <h1 className="cs-hero-title">HOTCOIN</h1>

          <p className="cs-hero-lead">
            A free, universal digital token created by Sabeer Bhatia, co-founder of Hotmail.
            Designed to power the next generation of user engagement, HOTCOIN lets users earn
            rewards across partner apps, digital platforms, and third-party ecosystems.
          </p>

          <div className="cs-hero-frame">
            <img
              src="/projects/hotcoin-hero.png"
              alt="HOTCOIN dual laptop showcase featuring Connect. Create. Earn. and Sabeer Bhatia"
              className="cs-hero-img"
            />
            <div className="cs-frame-glow" aria-hidden="true" />
          </div>
        </div>
      </header>

      <EditorialMotive
            title="Bringing universal digital rewards to everyday apps."
            leadStart="The motivation behind HOTCOIN was to move beyond isolated loyalty points and create a "
            leadHighlight="universal social engagement currency"
            leadEnd="—allowing users to earn tokens for signing up, watching content, sharing posts, and inviting friends across partner apps."
            offsetBody="Rather than locking rewards inside a single platform, HOTCOIN delivers a complete incentive infrastructure with real-time action validation, a Polygon-based user wallet, partner APIs, and fraud-prevention layers that keep every distribution transparent."
          />

          <section className="cs-media-block page-container">
            <div className="cs-mockup-showcase">
              <img
                src="/projects/hotcoin-screen-1.png"
                alt="HOTCOIN primary hero experience — Connect. Create. Earn."
                className="cs-showcase-img"
              />
            </div>
          </section>

          <EditorialGoal
            num="01"
            kicker="Goal of the design"
            title="The goal was to make Web3 rewards feel as simple and accessible as free email."
            offsetBody="We built an end-to-end blockchain ecosystem: minting the utility token on Ethereum, configuring a fast Polygon wallet for balance tracking, minting ecosystem videos and images as NFTs, and listing the token on a P2P exchange for seamless trading."
          />

          <EditorialPillars
            num="02"
            kicker="Ecosystem & Platform Features"
            items={[
              {
                idx: "01",
                title: "Unified HOTCOIN Wallet",
                description:
                  "Polygon-based wallet tracking earned HTCN balances and complete cross-app transaction history.",
                tag: "Polygon Network",
              },
              {
                idx: "02",
                title: "Multi-App Partner APIs",
                description:
                  "Plug-and-play APIs enabling partner apps like Netagram and creator tools to reward user actions.",
                tag: "Real-Time Sync",
              },
              {
                idx: "03",
                title: "Referral & Action Tracking",
                description:
                  "Rewards meaningful milestones—app downloads, video creation, tutorials, and friend invites.",
                tag: "Fraud Validated",
              },
              {
                idx: "04",
                title: "NFT Media & P2P Exchange",
                description:
                  "Mints videos and images as NFTs while connecting earned utility tokens to P2P asset trading.",
                tag: "Ethereum + P2P",
              },
            ]}
          />

          <section className="cs-brand-showcase-section page-container">
            <div className="cs-brand-grid-duo">
              <div className="cs-brand-card">
                <img
                  src="/projects/hotcoin-screen-2.png"
                  alt="HOTCOIN — The Hotmail of Digital Wallets featuring Sabeer Bhatia"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>FOUNDER VISION · SABEER BHATIA</span>
                </div>
              </div>

              <div className="cs-brand-card">
                <img
                  src="/projects/hotcoin-screen-3.png"
                  alt="HOTCOIN-Enabled Apps partner directory"
                  className="cs-brand-img"
                />
                <div className="cs-card-caption">
                  <span>HOTCOIN-ENABLED APPS · CROSS-PLATFORM REWARDS</span>
                </div>
              </div>
            </div>
          </section>

          {/* Unified Polygon Wallet Showcase */}
          <section className="cs-interactive-section page-container">
            <div className="ed-kicker-row">
              <span className="ed-num">03</span>
              <span>Interactive Prototype · Unified Polygon Wallet</span>
            </div>

            <div className="cs-mockup-wrapper">
              <div className="hc-wallet-mockup-wrap">
                <img
                  src="/projects/hotcoin-wallet-mockup.png"
                  alt="HOTCOIN Unified Polygon Wallet mobile interface showing balance, recent transactions, and Refer & Earn"
                  className="hc-wallet-mockup-img"
                />
              </div>

              <div className="cs-phone-side-notes">
                <div className="ed-pillars-list">
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">01</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Ethereum Token &amp; Polygon Wallet
                      </h4>
                      <p className="ed-pillar-desc">
                        Utility token deployed on Ethereum with fast, low-fee Polygon balance
                        tracking.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">02</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Media Minting as NFTs
                      </h4>
                      <p className="ed-pillar-desc">
                        Ecosystem videos and images are minted as NFTs for verifiable creator
                        ownership.
                      </p>
                    </div>
                  </div>
                  <div className="ed-pillar-row" style={{ gridTemplateColumns: "40px 1fr" }}>
                    <span className="ed-pillar-idx">03</span>
                    <div>
                      <h4 className="ed-pillar-title" style={{ marginBottom: "6px" }}>
                        Partner Analytics &amp; Fraud Guard
                      </h4>
                      <p className="ed-pillar-desc">
                        Campaign monitoring and validation layers protect reward integrity across
                        apps.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EditorialCredits
            leftLabel="Platform & Specs"
            leftPrimary="Web App, iOS, Android & Partner APIs"
            leftSecondary="Ethereum Utility Token · Polygon Wallet · P2P Exchange"
            credits={[
              { num: "01", role: "Client", value: "Sabeer Bhatia (Hotmail Co-founder)" },
              { num: "02", role: "Architecture", value: "Ethereum + Polygon + NFTs" },
              { num: "03", role: "Ecosystem", value: "Multi-App Rewards & Referrals" },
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
            href="http://hotcoinapp.com/"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Visit hotcoinapp.com ↗
          </a>
          <a
            href="https://www.armia.com/portfolio/hotcoin"
            target="_blank"
            rel="noreferrer"
            className="cs-footer-back"
            style={{ textDecoration: "none" }}
          >
            Armia Case Study ↗
          </a>
        </div>
        <p className="cs-footer-copy">
          HOTCOIN · Universal Digital Token Platform · w/ Sabeer Bhatia
        </p>
      </footer>
    </main>
  );
}
