import styles from "./provider-network.module.css";

const requesters = [
  { name: "Online services", detail: "Websites, email, SaaS" },
  { name: "Developer tools", detail: "CLIs, SDKs, Terraform" },
  { name: "AI agents & platforms", detail: "Autonomous agents" },
];

const providers = [
  { name: "Registrars", detail: "Registration" },
  { name: "DNS providers", detail: "DNS records" },
  { name: "Agent registries", detail: "Agent discovery" },
];

const steps = [
  "A service requests setup",
  "The domain owner authorizes",
  "The provider applies it",
];

function Connector({ side }: { side: "in" | "out" }) {
  return (
    <div className={`${styles.connector} ${side === "in" ? styles.connectorIn : styles.connectorOut}`} aria-hidden="true">
      <span className={styles.branch} />
      <span className={styles.branch} />
      <span className={styles.branch} />
      <span className={styles.spine} />
      <span className={styles.trunk}><span className={styles.pulse} /></span>
    </div>
  );
}

/** Conceptual hero diagram: many requesters, one coordination layer, many providers. */
export default function ProviderNetwork() {
  return (
    <figure className={styles.network} aria-labelledby="network-title" aria-describedby="network-scope">
      <div className={styles.panel}>
        <div className={styles.bar}>
          <span id="network-title" className={styles.title}>One integration. Many providers.</span>
          <span>conceptual</span>
        </div>
        <p className="visually-hidden">Online services, developer tools, and AI agents and platforms connect once to Seamless Connect, which coordinates with registrars, DNS providers, and agent registries.</p>
        <div className={styles.map} aria-hidden="true">
          <ul className={styles.column}>
            {requesters.map((node) => <li className={styles.node} key={node.name}><strong>{node.name}</strong><span>{node.detail}</span></li>)}
          </ul>
          <Connector side="in" />
          <div className={styles.hub}>
            <span className={styles.hubMark}>seamless<span>/</span>connect</span>
            <span>Cross-provider coordination</span>
          </div>
          <Connector side="out" />
          <ul className={styles.column}>
            {providers.map((node) => <li className={styles.node} key={node.name}><strong>{node.name}</strong><span>{node.detail}</span></li>)}
          </ul>
        </div>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</li>
          ))}
        </ol>
      </div>
      <figcaption className={styles.scope} id="network-scope"><span aria-hidden="true">*</span>Conceptual network, not live integrations. Availability and verification depend on the operation and participating provider integrations.</figcaption>
    </figure>
  );
}
