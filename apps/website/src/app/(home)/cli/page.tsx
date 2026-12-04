import { IconArrowUpRight, IconTerminal2 } from "@tabler/icons-react";
import type { Metadata } from "next";
import { PageArrival, PageLink } from "@/app/components/page-link";
import { SectionHeading } from "@/app/components/section-heading";
import { Eyebrow, HomeHeroHeading, Lead } from "@/app/components/typography";
import { AnimatedCopyButton } from "@/components/animated-copy-button";
import { DarkSection } from "@/components/dark-section";
import { socialImage } from "@/lib/social-image";
import styles from "./page.module.css";

const title = "Zonos CLI";
const description =
  "Scaffold an agent project, deploy to Zonos Cloud, and inspect running sessions from your terminal.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cli" },
  openGraph: { title, description, images: [socialImage], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

const commands = [
  "bun install zonos",
  "zonos init my-agent --install",
  "cd my-agent",
  "zonos login",
  "zonos workspace create my-agent",
  "zonos workspace link my-agent",
  "zonos deploy",
];

const workflow = [
  {
    title: "Scaffold the project",
    description: "Create a TypeScript agent registry and install its project dependencies.",
  },
  {
    title: "Link a workspace",
    description: "Sign in, then connect your project to a new or existing Zonos Cloud workspace.",
  },
  {
    title: "Deploy your registry",
    description: "Send your agent definitions to Zonos Cloud and get the connection details for your SDK client.",
  },
];

const operations = [
  {
    title: "Inspect an agent",
    command: "zonos agents assistant info",
    description: "Check the agent’s mode, machine state, and active sessions.",
  },
  {
    title: "Follow a session",
    command: "zonos agents assistant logs --session <id> --follow",
    description: "Read or stream session events as JSON lines.",
  },
  {
    title: "Review objectives",
    command: "zonos agents assistant objectives list",
    description: "See the objectives assigned to an agent.",
  },
];

function ShellCommand({ command }: { command: string }) {
  return (
    <code>
      {command.split(" ").map((word, index) => (
        <span
          key={`${word}-${index}`}
          data-syntax={index === 0 ? "command" : word.startsWith("--") ? "option" : undefined}
        >
          {index > 0 && " "}{word}
        </span>
      ))}
    </code>
  );
}

function QuickstartLink() {
  return (
    <PageLink href="/docs/cli" className={styles.cta}>
      Read the quickstart <IconArrowUpRight size={16} aria-hidden />
    </PageLink>
  );
}

export default function CliPage() {
  return (
    <main id="top" className="home-page relative isolate overflow-x-clip">
      <PageArrival pathname="/cli" />
      <section className={`home-hero ${styles.hero}`} aria-labelledby="cli-title">
        <div className={styles.heroInner}>
          <div>
            <Eyebrow className="text-primary">Early access</Eyebrow>
            <HomeHeroHeading id="cli-title" className="px-0">
              {title}
            </HomeHeroHeading>
            <Lead className="mt-5 max-w-[45ch]">{description}</Lead>
            <QuickstartLink />
          </div>

          <figure className={styles.terminal}>
            <figcaption className={styles.terminalBar}>
              <span>
                <IconTerminal2 size={17} aria-hidden />
                New project
              </span>
              <AnimatedCopyButton text={commands.join("\n")} />
            </figcaption>
            <ol className={styles.commandList}>
              {commands.map((command) => (
                <li key={command}>
                  <span aria-hidden>$</span>
                  <ShellCommand command={command} />
                </li>
              ))}
            </ol>
          </figure>
        </div>
      </section>

      <section
        className={styles.workflow}
        data-home-divider=""
        data-nav-theme="light"
        aria-labelledby="cli-workflow-title"
      >
        <div className={styles.sectionInner}>
          <SectionHeading
            id="cli-workflow-title"
            title="From local project to deployed agent"
          />
          <ol className={styles.steps}>
            {workflow.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DarkSection className={styles.operations} data-home-divider="" aria-labelledby="cli-operations-title">
        <SectionHeading id="cli-operations-title" title="Manage agents from the terminal" />
        <ul className={styles.operationList}>
          {operations.map((operation) => (
            <li key={operation.command}>
              <div>
                <h3>{operation.title}</h3>
                <p>{operation.description}</p>
              </div>
              <ShellCommand command={operation.command} />
            </li>
          ))}
        </ul>
      </DarkSection>
    </main>
  );
}
