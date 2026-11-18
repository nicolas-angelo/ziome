import type { Metadata } from "next";
import Script from "next/script";
import { HarnessCard } from "./components/harness-card";
export const metadata: Metadata = {
  title: "Zonos Labs \u2014 Intelligence with initiative",
  description:
    "Zonos Labs explores intelligence with initiative: persistent agents, connected environments, and the foundations of autonomous agency.",
};
export default function Page() {
  return (
    <>
      {"\n"}
      <div className={"reading-progress"} aria-hidden={"true"}>
        <span></span>
      </div>
      {"\n"}
      {"\n"}
      <main id="top">
        {"\n"}
        <section className={"arrival"} aria-labelledby={"arrival-title"}>
          {"\n"}
          <div className={"arrival-shade"} aria-hidden={"true"}></div>
          {"\n"}
          <div className={"hero-copy"}>
            <h1 id={"arrival-title"}>
              {"Step into "}
              <br />
              <em>{"the uncharted."}</em>
            </h1>
            <p className={"arrival-intro"}>
              {
                "We\u2019re building the connected foundations for a more autonomous software ecosystem."
              }
            </p>
          </div>
          {"\n"}
          <div className={"planet-stage"}>
            <canvas
              id={"field"}
              role={"img"}
              aria-label={
                "A stylized shaded globe with engraved cartographic lines and dots orbiting a separate outer border"
              }
            ></canvas>
          </div>
          {"\n"}
          <div className={"arrival-foot"}>
            <a className={"begin-story"} href={"#discovery"}>
              {"EXPLORE THE WORLD "}
              <span>{"\u2193"}</span>
            </a>
          </div>
          {"\n"}
        </section>
        {"\n\n"}
        <section
          className="departure-intro chapter"
          id="discovery"
          aria-labelledby="departure-title"
        >
          <div className="chapter-rule">
            <span>II / A WORLD OF OUR OWN</span>
          </div>
          <div className="departure-copy">
            <p className="eyebrow">THE GREAT DEPARTURE</p>
            <h2 id="departure-title">
              We chose to build
              <br />
              <em>our own world.</em>
            </h2>
            <p className="departure-subtitle">
              Our ambitions had outgrown the tools we inherited.
            </p>
            <p className="departure-summary">
              So we left familiar ground and began building our own. A harness,
              a browser, and the connections between them. Each discovery
              brought us closer to a world where intelligence has room to act.
            </p>
            <a className="story-cta" href="/story">
              Read the story <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section
          id={"awakening"}
          className={"encounter chapter"}
          aria-labelledby={"encounter-title"}
        >
          {"\n"}
          <div className={"chapter-rule"}>
            <span>{"III / THE FIRST ENCOUNTER"}</span>
          </div>
          {"\n"}
          <div
            className={"birth-scene"}
            role={"img"}
            aria-label={
              "A point of green light gathers from the darkness, revealing the Zonos emblem. A new presence awakens."
            }
          >
            {"\n"}
            <canvas id={"birth-field"} aria-hidden={"true"}></canvas>
            <div className={"birth-light"} aria-hidden={"true"}></div>
            <img className={"birth-mark"} src={"/zonos-mark.svg"} alt={""} />
            <div className={"birth-caption"} aria-hidden={"true"}>
              <span className={"birth-status"}>{"A PRESENCE AWAKENS"}</span>
              <span>{"\u03b6 / ZONOS"}</span>
            </div>
            {"\n"}
          </div>
          {"\n"}
          <div className={"encounter-intro reveal"}>
            <div className={"encounter-greeting"}>
              <p className={"eyebrow"}>{"THE ALWAYS-ON AGENT"}</p>
              <h2 id={"encounter-title"}>
                {"Hello, "}
                <em>{"Traveler."}</em>
              </h2>
              <p className={"encounter-name"}>{"I\u2019m Zonos."}</p>
            </div>
            <div className={"encounter-copy"}>
              <p className={"encounter-lead"}>
                {"The intelligence running through this world."}
              </p>
              <p>
                {
                  "A continuous presence across the tools, environments, and connections you\u2019ll discover next. Built to carry context, understand the systems around it, and act with initiative."
                }
              </p>
              <p>
                {
                  "An open-source, multimodal agent harness. Universal and extensible by design. Ready between tasks. Still with you when the work changes."
                }
              </p>
              <div className={"encounter-traits"}>
                <span>{"INITIATIVE"}</span>
                <span>{"CONTINUITY"}</span>
                <span>{"AWARENESS"}</span>
              </div>
            </div>
          </div>
          {"\n"}
          <div className={"philosophy-reading"}>
            <details className={"lore-disclosure"}>
              <summary>
                <span>{"01 / THE INTELLIGENCE"}</span>
                <b>{"A presence that persists."}</b>
                <i aria-hidden={"true"}>
                  <svg aria-hidden="true" viewBox={"0 0 20 20"} fill={"none"}>
                    <path d={"m5 7.5 5 5 5-5"}></path>
                  </svg>
                </i>
              </summary>
              <div className={"manifesto-body"}>
                <div className={"manifesto-mark"} aria-hidden={"true"}>
                  {"\u03b6"}
                </div>
                <div className={"manifesto-text"}>
                  <p>
                    {
                      "Most agents exist for a task. They start, execute, and stop. Their context and capabilities are tied to that moment."
                    }
                  </p>
                  <p>
                    {
                      "Zonos is built for continuity. Identity, memory, and capabilities persist across sessions, so the next action begins with the thread intact."
                    }
                  </p>
                  <p>
                    {
                      "It remains aware of the systems you connect. It can recognize a meaningful change, initiate work within your policies, and coordinate with other agents."
                    }
                  </p>
                  <p className={"manifesto-emphasis"}>
                    {"Always on."}
                    <br />
                    <em>{"Ready for what comes next."}</em>
                  </p>
                  <p>
                    {
                      "An open-source, multimodal harness. Extensible by design, with a shared foundation for working across models, tools, and environments."
                    }
                  </p>
                  <p>
                    {
                      "Its initiative comes from the goals, triggers, and boundaries you define. You shape the journey. Zonos carries the thread."
                    }
                  </p>
                  <p className={"manifesto-final"}>
                    {"One continuous intelligence."}
                    <br />
                    {"More of the world within reach."}
                  </p>
                </div>
              </div>
            </details>
            <details className={"lore-disclosure"}>
              <summary>
                <span>{"02 / THE AXIOMS"}</span>
                <b>{"Fundamental truths encoded into his nature."}</b>
                <i aria-hidden={"true"}>
                  <svg aria-hidden="true" viewBox={"0 0 20 20"} fill={"none"}>
                    <path d={"m5 7.5 5 5 5-5"}></path>
                  </svg>
                </i>
              </summary>
              <div className={"greek-grid"}>
                <article className={"axiom-card"}>
                  <div className={"axiom-emblem"} aria-hidden={"true"}>
                    <svg aria-hidden="true" viewBox={"0 0 64 64"} fill={"none"}>
                      <path d={"M32 48V29"}></path>
                      <path
                        d={"M32 35C17 35 16 23 18 17c10 0 16 5 14 18Z"}
                        fill={"currentColor"}
                        fillOpacity={".15"}
                      ></path>
                      <path d={"M32 29c0-12 8-17 15-17 2 10-4 19-15 21"}></path>
                      <circle
                        cx={"32"}
                        cy={"48"}
                        r={"2.5"}
                        fill={"currentColor"}
                        stroke={"none"}
                      ></circle>
                    </svg>
                  </div>
                  <span className={"greek-word"}>
                    {"\u03b6\u1ff6\u03bd "}
                    <small>{"z\u014dn"}</small>
                  </span>
                  <h3>{"Life / agents that persist"}</h3>
                  <p>
                    {
                      "Living, alive. The name inspires continuity of identity, context, and capability beyond any single execution."
                    }
                  </p>
                  <a
                    href={
                      "https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Amiddle-liddell.perseus-eng2-n14420/"
                    }
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                  >
                    {"LEXICON \u2197"}
                  </a>
                </article>
                <article className={"axiom-card"}>
                  <div className={"axiom-emblem"} aria-hidden={"true"}>
                    <svg aria-hidden="true" viewBox={"0 0 64 64"} fill={"none"}>
                      <path d={"M16 43c0-15 11-25 28-25"}></path>
                      <path d={"M34 12l12 6-7 12"}></path>
                      <path d={"M22 47c0-11 8-19 19-19"} opacity={".35"}></path>
                      <circle
                        cx={"16"}
                        cy={"43"}
                        r={"3"}
                        fill={"currentColor"}
                        stroke={"none"}
                      ></circle>
                    </svg>
                  </div>
                  <span className={"greek-word"}>
                    {"\u1f41\u03c1\u03bc\u03ae "}
                    <small>{"horm\u0113"}</small>
                  </span>
                  <h3>{"Initiative / the impulse to act"}</h3>
                  <p>
                    {
                      "An impulse or movement toward action. Our interpretation: agents that respond to relevant signals within the goals and boundaries you define."
                    }
                  </p>
                  <a
                    href={
                      "https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Amiddle-liddell.perseus-eng2-n23632/"
                    }
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                  >
                    {"LEXICON \u2197"}
                  </a>
                </article>
                <article className={"axiom-card"}>
                  <div className={"axiom-emblem"} aria-hidden={"true"}>
                    <svg aria-hidden="true" viewBox={"0 0 64 64"} fill={"none"}>
                      <path d={"M15 37V30a17 17 0 0 1 34 0v7"}></path>
                      <path d={"M20 43h24"}></path>
                      <path d={"M25 49h14"} opacity={".4"}></path>
                      <circle
                        cx={"32"}
                        cy={"31"}
                        r={"5"}
                        fill={"currentColor"}
                        stroke={"none"}
                      ></circle>
                    </svg>
                  </div>
                  <span className={"greek-word"}>
                    {"\u1f11\u03c4\u03bf\u1fd6\u03bc\u03bf\u03c2 "}
                    <small>{"hetoimos"}</small>
                  </span>
                  <h3>{"Readiness / available to act"}</h3>
                  <p>
                    {
                      "Ready, prepared, at hand. An agent\u2019s availability needn\u2019t depend on constant execution. It can remain ready while dormant."
                    }
                  </p>
                  <a
                    href={
                      "https://atlas.perseus.tufts.edu/dictionaries/headword/%E1%BC%91%CF%84%CE%BF%E1%BF%96%CE%BC%CE%BF%CF%82/"
                    }
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                  >
                    {"LEXICON \u2197"}
                  </a>
                </article>
                <article className={"axiom-card"}>
                  <div className={"axiom-emblem"} aria-hidden={"true"}>
                    <svg aria-hidden="true" viewBox={"0 0 64 64"} fill={"none"}>
                      <path d={"M20 16a20 20 0 1 0 24 0"}></path>
                      <path d={"M32 14v18l10 7"}></path>
                      <circle
                        cx={"32"}
                        cy={"12"}
                        r={"3"}
                        fill={"currentColor"}
                        stroke={"none"}
                      ></circle>
                    </svg>
                  </div>
                  <span className={"greek-word"}>
                    {"\u03ba\u03b1\u03b9\u03c1\u03cc\u03c2 "}
                    <small>{"kairos"}</small>
                  </span>
                  <h3>{"Timing / the moment that matters"}</h3>
                  <p>
                    {
                      "The right or opportune moment. We\u2019re designing for meaningful action when circumstances call for it."
                    }
                  </p>
                  <a
                    href={
                      "https://atlas.perseus.tufts.edu/dictionaries/entry/urn%3Acite2%3Ascaife-viewer%3Adictionary-entries.atlas_v1%3Amiddle-liddell.perseus-eng2-n16341/"
                    }
                    target={"_blank"}
                    rel={"noopener noreferrer"}
                  >
                    {"LEXICON \u2197"}
                  </a>
                </article>
              </div>
              <p className={"inspiration-note"}>
                {
                  "Philosophical inspirations for our design, not claims of consciousness or independent desires."
                }
              </p>
            </details>
          </div>
          {"\n"}
          <div className={"encounter-invitation reveal"}>
            <p>{"A new world lies ahead."}</p>
            <p className={"invitation-answer"}>
              {"Let\u2019s discover it together."}
            </p>
            <a className={"voyage-link"} href={"#world"}>
              {"Explore with Zonos "}
              <span>{"\u2193"}</span>
            </a>
          </div>
          {"\n"}
        </section>
        {"\n"}
        <section
          id={"world"}
          className={"sectors chapter"}
          aria-labelledby={"world-title"}
        >
          <div className={"chapter-rule"}>
            <span>{"IV / THE SECTORS"}</span>
          </div>
          <div className={"sectors-heading"}>
            <div>
              <p className={"eyebrow"}>{"YOUR JOURNEY CONTINUES"}</p>
              <h2 id={"world-title"}>
                {"Every sector "}
                <br />
                <em>{"holds a discovery."}</em>
              </h2>
              <p>
                {
                  "Follow your curiosity. Find the artifacts, ideas, and outposts taking shape across this world."
                }
              </p>
            </div>
            <div className={"sector-controls"}>
              <button
                type={"button"}
                className={"sector-prev"}
                aria-label={"Previous sector"}
              >
                <svg aria-hidden="true" viewBox={"0 0 24 24"}>
                  <path d={"m14 6-6 6 6 6"}></path>
                </svg>
              </button>
              <button
                type={"button"}
                className={"sector-next"}
                aria-label={"Next sector"}
              >
                <svg aria-hidden="true" viewBox={"0 0 24 24"}>
                  <path d={"m10 6 6 6-6 6"}></path>
                </svg>
              </button>
            </div>
          </div>
          <div
            className={"sector-track"}
            tabIndex={0}
            role={"region"}
            aria-roledescription={"carousel"}
            aria-label={"Explore the sectors"}
          >
            <article
              className={"sector-card"}
              role={"group"}
              aria-roledescription={"slide"}
              aria-label={"01 of 4: The Rootlands"}
            >
              <div className={"sector-image"}>
                <img
                  src={"/assets/sector-archive.webp"}
                  alt={
                    "An ancient archive of stone tablets, moss and luminous green light"
                  }
                  loading={"lazy"}
                />
                <span className={"sector-coordinate"}>{"SECTOR / 01"}</span>
              </div>
              <div className={"sector-content"}>
                <p className={"sector-tag"}>
                  {"MEMORY / CONTEXT / CONTINUITY"}
                </p>
                <h3>{"The Rootlands"}</h3>
                <p>
                  {"What came before becomes the ground for what comes next."}
                </p>
                <div className={"sector-status"}>
                  <span className={"sector-status-dot"}></span>
                  {" EXPEDITION FORTHCOMING"}
                </div>
              </div>
            </article>
            <article
              className={"sector-card"}
              role={"group"}
              aria-roledescription={"slide"}
              aria-label={"02 of 4: The Iron Forge"}
            >
              <div className={"sector-image"}>
                <img
                  src={"/assets/sector-forge.webp"}
                  alt={"A floating artifact above a volcanic stone forge"}
                  loading={"lazy"}
                />
                <span className={"sector-coordinate"}>{"SECTOR / 02"}</span>
              </div>
              <div className={"sector-content"}>
                <p className={"sector-tag"}>
                  {"TOOLS / RUNTIMES / CAPABILITY"}
                </p>
                <h3>{"The Iron Forge"}</h3>
                <p>{"Ideas take form. New capabilities enter the world."}</p>
                <div className={"sector-status"}>
                  <span className={"sector-status-dot"}></span>
                  {" EXPEDITION FORTHCOMING"}
                </div>
              </div>
            </article>
            <article
              className={"sector-card"}
              role={"group"}
              aria-roledescription={"slide"}
              aria-label={"03 of 4: The Far Reach"}
            >
              <div className={"sector-image"}>
                <img
                  src={"/assets/sector-observatory.webp"}
                  alt={
                    "An ancient observatory opening onto a distant alien horizon"
                  }
                  loading={"lazy"}
                />
                <span className={"sector-coordinate"}>{"SECTOR / 03"}</span>
              </div>
              <div className={"sector-content"}>
                <p className={"sector-tag"}>
                  {"PERCEPTION / BROWSING / DISCOVERY"}
                </p>
                <h3>{"The Far Reach"}</h3>
                <p>{"Beyond the familiar. More of the world within reach."}</p>
                <div className={"sector-status"}>
                  <span className={"sector-status-dot"}></span>
                  {" EXPEDITION FORTHCOMING"}
                </div>
              </div>
            </article>
            <article
              className={"sector-card"}
              role={"group"}
              aria-roledescription={"slide"}
              aria-label={"04 of 4: Astral Junction"}
            >
              <div className={"sector-image"}>
                <img
                  src={"/assets/sector-astral-junction.webp?v=6"}
                  alt={
                    "Sunlit desert exchange hub with satellite arrays, tanks and freight trucks, stacked cargo, and ships on a canyon river"
                  }
                  loading={"lazy"}
                />
                <span className={"sector-coordinate"}>{"SECTOR / 04"}</span>
              </div>
              <div className={"sector-content"}>
                <p className={"sector-tag"}>
                  {"SIGNALS / CONNECTIONS / COORDINATION"}
                </p>
                <h3>{"Astral Junction"}</h3>
                <p>
                  {"Beneath every action, the currents that connect it all."}
                </p>
                <div className={"sector-status"}>
                  <span className={"sector-status-dot"}></span>
                  {" EXPEDITION FORTHCOMING"}
                </div>
              </div>
            </article>
          </div>
          <div className={"sector-footer"}>
            <span className={"sector-position"} aria-live={"polite"}>
              {"01 / 04"}
            </span>
            <div className={"sector-progress"} aria-hidden={"true"}>
              <span></span>
            </div>
          </div>
        </section>
        {"\n\n"}
        <section
          id={"projects"}
          className={"projects chapter"}
          aria-labelledby={"projects-title"}
        >
          <div className={"chapter-rule"}>
            <span>{"V / EXPLORATIONS FROM THE LAB"}</span>
          </div>
          <div className={"projects-heading reveal"}>
            <div>
              <p className={"eyebrow"}>{"THE ZONOS LABS PROJECTS"}</p>
              <h2 id={"projects-title"}>
                {"Pieces of a world "}
                <br />
                <em>{"coming into being."}</em>
              </h2>
            </div>
            <p>
              {"Independent projects."}
              <br />
              {"A shared vision for intelligence with initiative."}
            </p>
          </div>
          <div className={"project-grid"}>
            <article className="project-card reveal">
              <HarnessCard />
              <div className="project-copy">
                <p className="project-type">PERSISTENT AGENCY</p>
                <h3>The Harness</h3>
                <p>
                  An extensible foundation for agents that retain context,
                  respond to events, and work across sessions.
                </p>
                <span className="project-status">
                  PROJECT PAGE FORTHCOMING <span>↗</span>
                </span>
              </div>
            </article>
            <article className={"project-card reveal"}>
              <div className={"project-image"}>
                <img
                  src={"/assets/project-mcp.svg?v=muted-glow-15"}
                  alt={
                    "A constellation of connections carrying signals into a central Zonos symbol"
                  }
                />
              </div>
              <div className={"project-copy"}>
                <p className={"project-type"}>{"CONNECTED CAPABILITY"}</p>
                <h3>{"The MCP Server"}</h3>
                <p>
                  {
                    "A connection to the systems agents work with. Tools and integrations, brought into a shared environment."
                  }
                </p>
                <span className={"project-status"}>
                  {"PROJECT PAGE FORTHCOMING "}
                  <span>{"\u2197"}</span>
                </span>
              </div>
            </article>
            <article className={"project-card reveal"}>
              <div className={"project-image"}>
                <img
                  src={"/assets/project-browser-tile.svg?v=muted-glow-12"}
                  alt={
                    "An abstract globe in muted Zonos green inside a rounded square"
                  }
                />
              </div>
              <div className={"project-copy"}>
                <p className={"project-type"}>{"A SHARED WORLD"}</p>
                <h3>{"The Browser"}</h3>
                <p>
                  {
                    "A browser reimagined for developers and agents. Built to share context, control, and the work itself."
                  }
                </p>
                <span className={"project-status"}>
                  {"PROJECT PAGE FORTHCOMING "}
                  <span>{"\u2197"}</span>
                </span>
              </div>
            </article>
          </div>
        </section>
        {"\n\n"}
      </main>
      {"\n"}
      <footer>
        <a
          className={"brand"}
          href={"#top"}
          aria-label={"Return to Zonos Labs home"}
        >
          <img src={"/zonos-mark.svg"} alt={""} />
          <span>{"zonos"}</span>
          <span className={"labs-word"}>{"labs"}</span>
        </a>
        <span>{"\u00a9 2026 ZONOS LABS"}</span>
        <a href={"#top"}>{"RETURN TO THE ORIGIN \u2191"}</a>
      </footer>
      {"\n\n\n\n\n"}
      <Script src={"/script.js?v=resume-7"} strategy="afterInteractive" />
      <Script src={"/birth.js?v=resume-3"} strategy="afterInteractive" />
      <Script src={"/sectors.js?v=1"} strategy="afterInteractive" />
    </>
  );
}
