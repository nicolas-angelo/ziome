import { ProjectCard, ProjectSection } from "./project-section";

export function AgentKit() {
  return (
    <ProjectSection
      id="agent-kit"
      chapter="THE ZONOS AGENT KIT"
      eyebrow="COMPONENTS FOR YOUR AGENT"
      title={
        <>
          A growing kit
          <br />
          <em>for your agent.</em>
        </>
      }
      description="An open harness you can extend, plus the components that connect Zonos to your stack. Starting with Astros MCP, with an SDK, CLI, and more developer tools to come."
    >
      <ProjectCard
        id="project-mcp"
        label="THE TOOLS"
        title="Astros MCP"
        image="/assets/project-mcp.svg?v=matte-glow-6"
        imageAlt="Zonos and MCP marks in overlapping rounded badges"
        description="Connect Zonos to the tools, services, and integrations it needs to act across your stack."
      />
    </ProjectSection>
  );
}
