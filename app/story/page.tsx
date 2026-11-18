import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Our Story — Zonos Labs",
  description:
    "The great departure: why we chose to build our own tools, environments, and connections.",
};

export default function StoryPage() {
  return (
    <>
      <main className="story-page">
        <section className="voyage chapter" aria-labelledby="story-title">
          <div className="chapter-rule">
            <span>II / A WORLD OF OUR OWN</span>
          </div>
          <div className="story-heading">
            <p className="eyebrow">THE GREAT DEPARTURE</p>
            <h1 id="story-title">
              A world <em>of our own.</em>
            </h1>
            <p>
              The story of choosing our own foundations—and discovering what we
              could build together.
            </p>
          </div>
          <div className={"voyage-body"}>
            <div className={"flight-chart"} aria-hidden={"true"}>
              <svg
                aria-hidden="true"
                className={"flight-route"}
                preserveAspectRatio={"none"}
              >
                <defs>
                  <linearGradient
                    id={"flight-trail"}
                    x1={"0"}
                    y1={"1"}
                    x2={"0"}
                    y2={"0"}
                  >
                    <stop stopColor={"#5eeaa8"} stopOpacity={".7"}></stop>
                    <stop
                      offset={"1"}
                      stopColor={"#5eeaa8"}
                      stopOpacity={".08"}
                    ></stop>
                  </linearGradient>
                  <linearGradient
                    id={"engine-plume"}
                    x1={"0"}
                    y1={"0"}
                    x2={"0"}
                    y2={"1"}
                  >
                    <stop stopColor={"#c1ffda"}></stop>
                    <stop
                      offset={".18"}
                      stopColor={"#5eeaa8"}
                      stopOpacity={".8"}
                    ></stop>
                    <stop
                      offset={"1"}
                      stopColor={"#5eeaa8"}
                      stopOpacity={"0"}
                    ></stop>
                  </linearGradient>
                  <linearGradient
                    id={"ship-hull"}
                    x1={"0"}
                    y1={"0"}
                    x2={"1"}
                    y2={"1"}
                  >
                    <stop stopColor={"#d7ead7"}></stop>
                    <stop offset={".5"} stopColor={"#779f89"}></stop>
                    <stop offset={"1"} stopColor={"#294d39"}></stop>
                  </linearGradient>
                </defs>
                <g className={"flight-stars"}></g>
                <path className={"flight-path"}></path>
                <path className={"flight-progress"}></path>
                <g className={"flight-stops"}></g>
                <g className={"flight-ship"}>
                  <path
                    className={"engine-plume"}
                    d={"M-3 9Q-5 32 0 62Q5 32 3 9Z"}
                    fill={"url(#engine-plume)"}
                  ></path>
                  <path
                    d={
                      "M0-21C-3-16-5-7-7-2L-14 8Q-15 12-11 10L-4 7L-3 13L3 13L4 7L11 10Q15 12 14 8L7-2C5-7 3-16 0-21Z"
                    }
                    fill={"url(#ship-hull)"}
                    stroke={"#c4ead2"}
                    strokeWidth={".65"}
                  ></path>
                  <path
                    d={"M0-12L-2 0Q0 4 2 0Z"}
                    fill={"#061c10"}
                    stroke={"#5eeaa8"}
                    strokeWidth={".6"}
                  ></path>
                  <path
                    d={"M-3 11H3"}
                    stroke={"#dcffe9"}
                    strokeWidth={"1.5"}
                  ></path>
                </g>
              </svg>
            </div>
            {"\n    "}
            <div className={"voyage-story"}>
              {"\n      "}
              <article
                className={"voyage-step reveal"}
                id={"departure"}
                data-discovery={"0"}
              >
                <p className={"eyebrow"}>{"01 / THE EDGE"}</p>
                <h3>
                  {"We reached the edges "}
                  <br />
                  {"of someone else\u2019s software."}
                </h3>
                <p>
                  {
                    "Our agents were getting more capable. The environments around them kept getting in the way."
                  }
                </p>
                <p>
                  {
                    "Adapting to the quirks of a harness. Engineering around decisions we couldn\u2019t change. Building elaborate workarounds for things that should have been simple."
                  }
                </p>
                <p className={"voyage-emphasis"}>
                  {"We could see what was possible."}
                  <br />
                  {"Getting there meant abandoning the old world."}
                </p>
              </article>
              <div className={"voyage-crossing"} aria-hidden={"true"}></div>
              {"\n      "}
              <article
                className={"voyage-step reveal"}
                id={"discoveries"}
                data-discovery={"1"}
              >
                <p className={"eyebrow"}>{"02 / THE DISCOVERIES"}</p>
                <h3>
                  {"Our departure happened "}
                  <br />
                  <em>{"one discovery at a time."}</em>
                </h3>
                <p>
                  {
                    "A custom harness gave us control over how our agents worked. Hosting our own model gave us a choice in what powered them. A browser let us rethink how we\u2014and our agents\u2014move through the web."
                  }
                </p>
                <p>
                  {
                    "MCP servers opened our tools. An integration gateway connected applications. Signals let agents respond to meaningful events and build workflows around them."
                  }
                </p>
                <p>
                  {
                    "An inbox gave them somewhere to receive work. A wallet gave them a way to access resources."
                  }
                </p>
                <p className={"voyage-emphasis"}>
                  {"Each discovery removed a constraint."}
                  <br />
                  {"Connecting them changed what was possible."}
                </p>
              </article>
              <div className={"voyage-crossing"} aria-hidden={"true"}></div>
              {"\n      "}
              <article className={"voyage-step reveal"} data-discovery={"2"}>
                <p className={"eyebrow"}>{"03 / THE CONNECTIONS"}</p>
                <h3>
                  {"Then the possibilities "}
                  <br />
                  <em>{"started connecting."}</em>
                </h3>
                <p>
                  {
                    "Our harness could operate our browser. Our agents could use the tools we built. Events could set work in motion, and workflows could carry it forward."
                  }
                </p>
                <p>
                  {
                    "We spent less time intervening at the same roadblocks. Our agents gained more room to act. We gained more control over the environment that made it possible."
                  }
                </p>
                <p className={"voyage-emphasis"}>
                  {"Software we could reshape"}
                  <br />
                  {"as our ambitions grew."}
                </p>
              </article>
              <div className={"voyage-crossing"} aria-hidden={"true"}></div>
              {"\n      "}
              <article className={"voyage-step reveal"} data-discovery={"3"}>
                <p className={"eyebrow"}>{"04 / THE NEW WORLD"}</p>
                <h3>
                  {"This is the world taking shape "}
                  <br />
                  <em>{"at Zonos Labs."}</em>
                </h3>
                <p>
                  {
                    "An evolving collection of tools, environments, and connections. Useful individually. More capable together."
                  }
                </p>
                <p>
                  {
                    "Every discovery unlocks another piece of the world\u2014and another chance to discover what it can become."
                  }
                </p>
                <a className={"voyage-link"} href={"/#awakening"}>
                  {"Meet the intelligence within "}
                  <span>{"\u2193"}</span>
                </a>
              </article>
              {"\n    "}
            </div>
            {"\n  "}
          </div>
          {"\n"}
        </section>
      </main>
      <footer>
        <a href="/">RETURN TO ZONOS LABS ↗</a>
        <span>© 2026 ZONOS LABS</span>
      </footer>
      <Script src="/flight.js?v=resume-4" strategy="afterInteractive" />
    </>
  );
}
