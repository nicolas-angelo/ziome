import { siteBrand } from "@zonos/site-content/brand";
import { IconTerminal2 } from "@tabler/icons-react";
// import { IconArrowUpRight } from "@tabler/icons-react";
import type { Metadata } from "next";
import { PageArrival } from "@/app/components/page-link";
// import { PageLink } from "@/app/components/page-link";
import { SectionHeading } from "@/app/components/section-heading";
import { Eyebrow, HomeHeroHeading, Lead } from "@/app/components/typography";
import { AnimatedCopyButton } from "@zonos/ui/components/animated-copy-button";
import { ShellCommand } from "@zonos/ui/components/shell-command";
import { DarkSection } from "@/components/dark-section";
import { socialImage } from "@/lib/social-image";

const title = `${siteBrand.name} CLI`;
const description =
  `Scaffold an agent project, deploy to ${siteBrand.name} Cloud, and inspect running sessions from your terminal.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cli" },
  openGraph: { title, description, images: [socialImage], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const commands = [
  "bun install ziome",
  "ziome init my-agent --install",
  "cd my-agent",
  "ziome login",
  "ziome workspace create my-agent",
  "ziome workspace link my-agent",
  "ziome deploy",
];

const workflow = [
  {
    title: "Scaffold the project",
    description: "Create a TypeScript agent registry and install its project dependencies.",
  },
  {
    title: "Link a workspace",
    description: `Sign in, then connect your project to a new or existing ${siteBrand.name} Cloud workspace.`,
  },
  {
    title: "Deploy your registry",
    description: `Send your agent definitions to ${siteBrand.name} Cloud and get the connection details for your SDK client.`,
  },
];

const operations = [
  {
    title: "Inspect an agent",
    command: "ziome agents assistant info",
    description: "Check the agent’s mode, machine state, and active sessions.",
  },
  {
    title: "Follow a session",
    command: "ziome agents assistant logs --session <id> --follow",
    description: "Read or stream session events as JSON lines.",
  },
  {
    title: "Review objectives",
    command: "ziome agents assistant objectives list",
    description: "See the objectives assigned to an agent.",
  },
];

/* function QuickstartLink() {
  return (
    <PageLink href="/docs/quickstart" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline hover:underline-offset-4">
      Read the quickstart <IconArrowUpRight size={16} aria-hidden />
    </PageLink>
  );
} */

export default function CliPage() {
  return (
    <main id="top" className="home-page relative isolate overflow-x-clip">
      <PageArrival pathname="/cli" />
      <section className={`home-hero min-h-0 px-[5%] [@media(max-width:760px)]:px-[6%]`} aria-labelledby="cli-title">
        <div className="mx-auto grid max-w-[1180px] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(32px,7vw,96px)] [@media(max-width:760px)]:grid-cols-1">
          <div>
            <Eyebrow className="text-primary">Early access</Eyebrow>
            <HomeHeroHeading id="cli-title" className="px-0">
              {title}
            </HomeHeroHeading>
            <Lead className="mt-5 max-w-[45ch]">{description}</Lead>
            {/* <QuickstartLink /> */}
          </div>

          <figure className="m-0 min-w-0 overflow-hidden rounded-[20px] [border:var(--satin-card-border)] [background:var(--satin-card-sheen),var(--satin-card-base)] [box-shadow:var(--satin-card-shadow)]">
            <figcaption className="flex items-center justify-between gap-[9px] border-0 border-b border-solid border-border py-[7px] pr-[9px] pl-[18px] text-[13px] text-muted-foreground">
              <span className="flex items-center gap-[9px]">
                <IconTerminal2 size={17} aria-hidden />
                New project
              </span>
              <AnimatedCopyButton text={commands.join("\n")} />
            </figcaption>
            <ol className="m-0 grid list-none gap-3 overflow-x-auto px-[18px] pt-[22px] pb-[26px]">
              {commands.map((command) => (
                <li className="flex gap-3 whitespace-nowrap text-[length:clamp(12px,1.5vw,15px)] text-(--syntax-text)" key={command}>
                  <span className="font-[family-name:var(--font-code)] text-primary select-none" aria-hidden>$</span>
                  <ShellCommand command={command} />
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      <section
        className="comparison-surface relative px-[5%] py-[clamp(78px,10vw,128px)] [@media(max-width:760px)]:px-[6%]"
        data-home-divider=""
        data-nav-theme="light"
        aria-labelledby="cli-workflow-title"
      >
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            id="cli-workflow-title"
            title="From local project to deployed agent"
          />
          <ol className="mx-0 mt-[clamp(28px,5vw,52px)] mb-0 grid list-none grid-cols-3 gap-[clamp(18px,4vw,52px)] p-0 [@media(max-width:760px)]:grid-cols-1">
            {workflow.map((step) => (
              <li className="border-0 border-t border-solid border-[color-mix(in_srgb,currentColor_19%,transparent)] pt-5" key={step.title}>
                <h3 className="m-0 text-[length:clamp(18px,2vw,23px)] leading-[1.2] font-[550] tracking-[-0.025em]">{step.title}</h3>
                <p className="mx-0 mt-2.5 mb-0 max-w-[43ch] text-[15px] leading-[1.65] text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DarkSection className="[--divider-surface:#252525]" data-home-divider="" aria-labelledby="cli-operations-title">
        <SectionHeading id="cli-operations-title" title="Manage agents from the terminal" />
        <ul className="mx-0 mt-[clamp(28px,5vw,52px)] mb-0 list-none p-0">
          {operations.map((operation) => (
            <li className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-x-[26px] gap-y-3.5 border-0 border-t border-solid border-border py-[18px] [@media(max-width:760px)]:grid-cols-1 [&_code]:[overflow-wrap:anywhere] [&_code]:text-[length:clamp(12px,1.5vw,15px)] [&_code]:text-(--syntax-text)" key={operation.command}>
              <div>
                <h3 className="m-0 text-[length:clamp(18px,2vw,23px)] leading-[1.2] font-[550] tracking-[-0.025em]">{operation.title}</h3>
                <p className="mx-0 mt-2.5 mb-0 max-w-[43ch] text-[15px] leading-[1.65] text-muted-foreground">{operation.description}</p>
              </div>
              <ShellCommand command={operation.command} />
            </li>
          ))}
        </ul>
      </DarkSection>
    </main>
  );
}
