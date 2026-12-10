import { IconTerminal2 } from "@tabler/icons-react";
import { ZonosIcon } from "@/components/icons/zonos";

export function AgentsSdkExample() {
  return (
    <div
      className="stack-agent-launch"
      role="img"
      aria-label="Artemis comes online to map potential lunar ice deposits and flag sites for follow-up observations. Artemis searches the network for collaborators."
    >
      <div className="stack-agent-command" aria-hidden="true">
        <IconTerminal2 />
        <code>{"createAgent({ ... })"}</code>
      </div>
      <div className="stack-agent-connection" aria-hidden="true" />
      <div className="stack-agent-session" aria-hidden="true">
        <div className="stack-agent-session-header">
          <span className="stack-agent-avatar"><ZonosIcon /></span>
          <strong>Artemis</strong>
          <span className="stack-agent-status">Online</span>
        </div>
        <div className="stack-agent-objectives">
          <strong>Objectives</strong>
          <ul>
            <li>Map potential lunar ice deposits</li>
            <li>Flag sites for follow-up observations</li>
          </ul>
        </div>
        <div className="stack-agent-event">
          <span className="stack-agent-radar" />
          <span>Searching network for collaborators…</span>
        </div>
      </div>
    </div>
  );
}
