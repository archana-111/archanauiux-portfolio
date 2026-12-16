interface EditorialMotiveProps {
  kicker?: string;
  title: string;
  leadStart: string;
  leadHighlight: string;
  leadEnd: string;
  offsetBody: string;
}

export function EditorialMotive({
  kicker = "Motive of the design",
  title,
  leadStart,
  leadHighlight,
  leadEnd,
  offsetBody,
}: EditorialMotiveProps) {
  return (
    <section className="ed-block jj-reveal page-container">
      <div className="ed-kicker-row">
        <span className="ed-dot" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 className="ed-display">{title}</h2>
      <p className="ed-lead">
        {leadStart}
        <span className="ed-accent-text">{leadHighlight}</span>
        {leadEnd}
      </p>
      <div className="ed-offset-wrap">
        <p className="ed-offset-body">{offsetBody}</p>
      </div>
    </section>
  );
}

interface EditorialGoalProps {
  num?: string;
  kicker?: string;
  title: string;
  offsetBody: string;
}

export function EditorialGoal({
  num = "01",
  kicker = "Goal of the design",
  title,
  offsetBody,
}: EditorialGoalProps) {
  return (
    <section className="ed-block jj-reveal page-container">
      <div className="ed-kicker-row">
        <span className="ed-num">{num}</span>
        <span>{kicker}</span>
      </div>
      <h2 className="ed-display">{title}</h2>
      <div className="ed-offset-wrap">
        <p className="ed-offset-body">{offsetBody}</p>
      </div>
    </section>
  );
}

interface PillarItem {
  idx: string;
  title: string;
  description: string;
  tag: string;
}

interface EditorialPillarsProps {
  num?: string;
  kicker: string;
  title?: string;
  items: PillarItem[];
}

export function EditorialPillars({
  num = "02",
  kicker,
  title,
  items,
}: EditorialPillarsProps) {
  return (
    <section className="ed-block jj-reveal page-container">
      <div className="ed-kicker-row">
        <span className="ed-num">{num}</span>
        <span>{kicker}</span>
      </div>
      {title && <h2 className="ed-display">{title}</h2>}
      <div className="ed-pillars-list">
        {items.map((item) => (
          <div className="ed-pillar-row" key={item.idx}>
            <span className="ed-pillar-idx">{item.idx}</span>
            <h3 className="ed-pillar-title">{item.title}</h3>
            <p className="ed-pillar-desc">{item.description}</p>
            <span className="ed-pillar-tag">{item.tag}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

interface CreditItem {
  num: string;
  role: string;
  value: string;
}

interface EditorialCreditsProps {
  leftLabel?: string;
  leftPrimary: string;
  leftSecondary: string;
  rightLabel?: string;
  credits: CreditItem[];
}

export function EditorialCredits({
  leftLabel = "Platform & Specs",
  leftPrimary,
  leftSecondary,
  rightLabel = "Behind this project",
  credits,
}: EditorialCreditsProps) {
  return (
    <section className="ed-block jj-reveal page-container">
      <div className="ed-credits-grid">
        <div>
          <div className="ed-kicker-row">
            <span className="ed-dot" aria-hidden="true" />
            <span>{leftLabel}</span>
          </div>
          <div className="ed-credits-meta">
            <strong>{leftPrimary}</strong>
            <span>{leftSecondary}</span>
          </div>
        </div>

        <div>
          <div className="ed-kicker-row">
            <span className="ed-dot" aria-hidden="true" />
            <span>{rightLabel}</span>
          </div>
          <div className="ed-credits-rows">
            {credits.map((c) => (
              <div className="ed-credit-row" key={c.num}>
                <span className="ed-credit-num">{c.num}</span>
                <span className="ed-credit-role">{c.role}</span>
                <span className="ed-credit-val">{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
