import type { Metadata } from "next";
import styles from "./style-guide.module.css";

export const metadata: Metadata = { title: "Style Guide — Zonos Labs" };

const colors = [
  ["Background", "#040706", "Page canvas"],
  ["Surface", "#102017", "Raised surfaces"],
  ["Primary text", "#eaf0e6", "Headings and key content"],
  ["Muted text", "#90a093", "Supporting copy"],
  ["Bright green", "#5eeaa8", "Current brand accent and emphasis"],
  ["Muted green", "#9bc5ac", "Project icons"],
  ["Ring green", "#799d82", "Floating navbar ring"],
  ["Soft green", "#b4cbbd", "Labels and secondary accents"],
  ["Border", "#1d2e24", "Dividers and outlines"],
];

export default function StyleGuide() {
  return (
    <main className={styles.guide}>
      <header className={styles.intro}>
        <p className={styles.label}>ZONOS LABS / DESIGN REFERENCE</p>
        <h1>Style guide.</h1>
        <p>
          A shared reference for our typography, components, and color. These
          samples bring the current greens together for comparison.
        </p>
        <nav className={styles.index} aria-label="Style guide sections">
          <a href="#typography">Typography</a>
          <a href="#components">Components</a>
          <a href="#palette">Palette</a>
          <a href="#section-example">Section example</a>
        </nav>
      </header>

      <section id="typography" className={styles.section}>
        <p className={styles.label}>01 / TYPOGRAPHY</p>
        <h2 className={styles.sectionTitle}>A voice for the uncharted.</h2>
        <p className={styles.description}>
          DM Sans for reading. IBM Plex Mono for coordinates, labels, and code.
          The scale adapts to smaller screens.
        </p>
        <div className={styles.typeRow}>
          <span>H1 / DISPLAY</span>
          <h1>
            Step into <em>the uncharted.</em>
          </h1>
        </div>
        <div className={styles.typeRow}>
          <span>H2 / SECTION</span>
          <h2>A world of our own.</h2>
        </div>
        <div className={styles.typeRow}>
          <span>H3 / CARD</span>
          <h3>Pieces of a new world.</h3>
        </div>
        <div className={styles.typeRow}>
          <span>H4 / SUBHEADING</span>
          <h4>Connected foundations</h4>
        </div>
        <div className={styles.typeRow}>
          <span>H5 / MINOR HEADING</span>
          <h5>Room for intelligence to act</h5>
        </div>
        <div className={styles.typeRow}>
          <span>H6 / SMALL HEADING</span>
          <h6>Every discovery opens a path</h6>
        </div>
        <div className={styles.typeRow}>
          <span>P / BODY</span>
          <p>
            We’re building tools, environments, and connections for a more
            autonomous software ecosystem. Useful individually. More capable
            together.
          </p>
        </div>
        <div className={styles.typeRow}>
          <span>SMALL / CAPTION</span>
          <small>An evolving collection of ideas from Zonos Labs.</small>
        </div>
        <div className={styles.typeRow}>
          <span>LABEL / MONO</span>
          <p className={styles.label}>SIGNALS / CONNECTIONS / COORDINATION</p>
        </div>
        <div className={styles.typeRow}>
          <span>A / LINK</span>
          <a className={styles.textLink} href="/story">
            Read the story ↗
          </a>
        </div>
        <div className={styles.typeRow}>
          <span>INLINE ELEMENTS</span>
          <p>
            Make room for <strong>bold decisions</strong>,{" "}
            <em>new possibilities</em>, and <code>persistent_context</code>.
          </p>
        </div>
        <div className={styles.codeSample}>
          <p className={styles.label}>PRE / CODE BLOCK</p>
          <pre>
            <code>{`const agent = {\n  name: "Zonos",\n  state: "ready",\n  context: "continuous",\n};\n\nawait agent.act();`}</code>
          </pre>
        </div>
      </section>

      <section id="components" className={styles.section}>
        <p className={styles.label}>02 / COMPONENTS</p>
        <h2 className={styles.sectionTitle}>The building blocks.</h2>
        <h3>Buttons</h3>
        <div className={styles.buttons}>
          <button className={styles.primary} type="button">
            Primary button <span>↗</span>
          </button>
          <button className="story-cta" type="button">
            Outlined button <span>↗</span>
          </button>
          <button className={styles.ghost} type="button">
            Quiet button <span>→</span>
          </button>
          <button className={styles.primary} type="button" disabled>
            Unavailable
          </button>
        </div>
        <p className={styles.note}>
          Buttons above are visual specimens. Hover or focus to inspect their
          states.
        </p>
        <div className={styles.cards}>
          <article className="project-card">
            <div className="project-image">
              <img
                src="/assets/sector-astral-junction.webp?v=6"
                alt="A sunlit desert exchange hub with cargo ships and satellite arrays"
              />
            </div>
            <div className="project-copy">
              <p className="project-type">CARD / MEDIA HEADER</p>
              <h3>Astral Junction</h3>
              <p>
                A meeting point for signals, travelers, and the work moving
                between worlds.
              </p>
              <a className={styles.textLink} href="/#world">
                Explore the sectors ↗
              </a>
            </div>
          </article>
          <article className="project-card">
            <div className="project-image">
              <img
                src="/assets/project-harness-tile.svg?v=muted-glow-10"
                alt="Muted green jetpack emblem in a rounded badge"
              />
            </div>
            <div className="project-copy">
              <p className="project-type">CARD / ICON</p>
              <h3>The Harness</h3>
              <p>
                An extensible foundation for agents that retain context, respond
                to events, and work across sessions.
              </p>
              <a className={styles.textLink} href="/#projects">
                Explore the projects ↗
              </a>
            </div>
          </article>
        </div>
      </section>

      <section id="palette" className={styles.section}>
        <p className={styles.label}>03 / COLOR PALETTE</p>
        <h2 className={styles.sectionTitle}>Greens, in context.</h2>
        <p className={styles.description}>
          Current colors and their uses. Bright green, muted icon green, and the
          navbar ring are shown separately so their differences are visible.
        </p>
        <div className={styles.swatches}>
          {colors.map(([name, hex, use]) => (
            <article className={styles.swatch} key={hex}>
              <div style={{ backgroundColor: hex }} />
              <h3>{name}</h3>
              <code>{hex.toUpperCase()}</code>
              <p>{use}</p>
            </article>
          ))}
        </div>
        <div className={styles.comparison}>
          <p className={styles.label}>
            ACCENT COMPARISON / SAME TYPE, DIFFERENT GREEN
          </p>
          {colors.slice(4, 8).map(([name, hex]) => (
            <p key={hex} style={{ color: hex }}>
              The world taking shape. <span>{name}</span>
            </p>
          ))}
        </div>
      </section>

      <section id="section-example" className={styles.section}>
        <p className={styles.label}>04 / SECTION EXAMPLE</p>
        <div className={styles.example}>
          <p className={styles.label}>II / A WORLD OF OUR OWN</p>
          <div className={styles.exampleBody}>
            <div>
              <p className={styles.label}>THE GREAT DEPARTURE</p>
              <h2>
                We chose to build
                <br />
                <em>our own world.</em>
              </h2>
              <p className={styles.lead}>
                Our ambitions had outgrown the tools we inherited.
              </p>
              <p>
                So we left familiar ground and began building our own. Each
                discovery brought us closer to a world where intelligence has
                room to act.
              </p>
              <a className="story-cta" href="/story">
                Read the story <span>↗</span>
              </a>
            </div>
            <img
              className={styles.exampleImage}
              src="/assets/project-browser-tile.svg?v=muted-glow-12"
              alt="An abstract green globe inside a rounded badge"
            />
          </div>
        </div>
      </section>
      <a className={styles.textLink} href="/">
        Return to Zonos Labs ↗
      </a>
    </main>
  );
}
