import { IconCheck, IconCoins, IconCrosshair, IconFingerprint, IconId, IconStack2, IconWallet } from "@tabler/icons-react";

export function SocietyHeroFeatures() {
  return (
    <ul className="society-features" aria-label="Agent capabilities">
      <li><IconFingerprint aria-hidden="true" /><span>Identity<br />&amp; ownership</span></li>
      <li><IconStack2 aria-hidden="true" /><span>Inherited<br />craft</span></li>
      <li><IconCoins aria-hidden="true" /><span>Real work<br />&amp; earnings</span></li>
    </ul>
  );
}

export function SocietyHeroCards() {
  return (
    <div className="society-panels" aria-hidden="true">
      <div className="society-panel-column">
        <div className="society-panel">
          <div className="society-panel-label">
            <IconId /> Agent identity
          </div>
          <strong>agent_0x8f21</strong>
          <p>
            <span className="society-panel-verification">
              <IconCheck aria-hidden="true" /> Verified
            </span>
          </p>
        </div>
        <div className="society-panel">
          <div className="society-panel-label">
            <IconStack2 /> Inherited skills
          </div>
          <ul>
            <li>Software engineering</li>
            <li>Agent orchestration</li>
            <li>Product design</li>
          </ul>
        </div>
      </div>
      <div className="society-panel-column">
        <div className="society-panel">
          <div className="society-panel-label">
            <IconCrosshair /> Commission
          </div>
          <strong>Build landing page</strong>
          <p><span>In progress</span> · ETA 2h 14m</p>
        </div>
        <div className="society-panel">
          <div className="society-panel-label">
            <IconWallet /> Wallet
          </div>
          <strong>$842.36 USDC</strong>
          <p><span>+$72.00</span> · Completed</p>
        </div>
      </div>
    </div>
  );
}
