import Link from "next/link";
import IndustryParticipants from "./components/industry-participants";
import Icon, { type IconKind } from "./components/principle-icon";
import ProviderNetwork from "./components/provider-network";
import { Arrow, crowdfundingUrl, docsUrl, Eyebrow, ExternalArrow, fanUrl, githubUrl, SiteFooter, SiteHeader } from "./components/site-chrome";
import styles from "./home.module.css";

const checklistsUrl = `${docsUrl}/tree/main/integration-checklists`;

const roadmap = [
  { name: "DNS configuration", anchor: "dns-configuration", detail: "via Domain Connect", focus: true },
  { name: "DNSSEC", anchor: "dnssec" },
  { name: "Primary / Secondary DNS", anchor: "primary-secondary-dns" },
  { name: "Domain registration", anchor: "domain-registration" },
  { name: "Agent bootstrapping", anchor: "agent-bootstrapping" },
];

const principles: { name: string; text: string; icon: IconKind }[] = [
  { name: "Open", text: "Developed in the open with a transparent process.", icon: "globe" },
  { name: "Neutral", text: "Designed to work across competing providers.", icon: "people" },
  { name: "Interoperable", text: "Built on open standards and common interfaces.", icon: "lock" },
];

const integrationPaths = [
  { role: "DNS provider", slug: "dns-provider", text: "Make authorized automation easier to adopt." },
  { role: "Service provider", slug: "service-provider", text: "Less friction between signup and a working domain." },
  { role: "Registrar", slug: "registrar", text: "A new path to domain buyers." },
];

export default function Home() {
  return (
    <main>
      <SiteHeader current="home" />

      <section className={`band band-dark grid-backdrop ${styles.hero}`} id="top" aria-labelledby="home-title">
        <div className={`frame ${styles.heroFrame}`}>
          <div className={styles.heroCopy}>
            <Eyebrow index="//">Open source · Cross-provider · Nonprofit</Eyebrow>
            <h1 id="home-title">Domain operations, made seamless<em>.</em></h1>
            <p className="lede">A neutral coordination layer between <strong>service providers</strong>, <strong>DNS providers</strong>, and <strong>registrars</strong>, initially focused on DNS configuration through Domain Connect.</p>
            <div className={styles.heroActions}>
              <a className="button button-primary" href={githubUrl} target="_blank" rel="noreferrer">Explore GitHub <ExternalArrow /></a>
              <Link className="button button-ghost" href="/use-cases/">See use cases <Arrow /></Link>
            </div>
          </div>
          <ProviderNetwork />
        </div>
      </section>

      <section className="band" id="integrate" aria-labelledby="operations-heading">
        <div className={`frame split ${styles.useCases}`}>
          <div className="col">
            <Eyebrow index="01">Use cases</Eyebrow>
            <h2 className="display" id="operations-heading">Integrate once.<br />Reach across providers.</h2>
            <p className="body">Today, service providers build separate integrations with DNS providers and registrars. Seamless Connect begins with DNS configuration through Domain Connect, so participating providers can integrate once to reach a broader ecosystem.</p>
            <div className="text-links"><Link className="text-link" href="/use-cases/">Explore use cases and protocols <Arrow /></Link></div>
          </div>
          <div className="col">
            <Eyebrow index="→" id="roadmap-heading">Roadmap</Eyebrow>
            <ol className={`rows ${styles.roadmap}`} aria-labelledby="roadmap-heading">
              {roadmap.map((item, index) => (
                <li key={item.anchor}>
                  <Link className="row" href={`/use-cases/#${item.anchor}`}>
                    <span className="row-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="row-title">{item.name}{item.detail && <small>{item.detail}</small>}</span>
                    {item.focus ? <span className="pill pill-accent">initial focus</span> : <Arrow />}
                  </Link>
                </li>
              ))}
            </ol>
            <p className="note">Roadmap, not live availability. Availability depends on the operation and participating provider integrations.</p>
          </div>
        </div>
      </section>

      <section className="band band-soft" id="public-infrastructure" aria-labelledby="open-heading">
        <div className="frame">
          <div className={styles.principlesHead}>
            <div>
              <Eyebrow index="02">Open infrastructure</Eyebrow>
              <h2 className="display" id="open-heading">Built for the Internet,<br />not a single provider.</h2>
            </div>
            <p className="body">Seamless Connect supports interoperability across competing providers while preserving their authority over authorization, policy, and execution. Provider workflows, APIs, CLIs, and authorized software agents are ways to access the coordination service.</p>
          </div>
          <ul className={`cells ${styles.principles}`}>
            {principles.map((principle, index) => (
              <li key={principle.name}>
                <div className={styles.principleTop}><span className="row-index">principle.{String(index + 1).padStart(2, "0")}</span><Icon kind={principle.icon} /></div>
                <h3>{principle.name}</h3>
                <p>{principle.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.principlesFoot}>
            <p>Nonprofit administration is provided by the <a href={fanUrl} target="_blank" rel="noreferrer">Foundation for Agentic Networks (FAN)</a>. Technical participation is independent of sponsorship.</p>
            <Link className="text-link" href="/charter/">Read the project charter <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className={`band band-dark ${styles.build}`} id="support" aria-labelledby="community-heading">
        <div className="frame split">
          <div className="col">
            <Eyebrow index="03">Build with us</Eyebrow>
            <h2 className={`display ${styles.buildTitle}`} id="community-heading">Help build the Internet’s shared infrastructure.</h2>
            <p className="body">We’re seeking DNS providers, service providers, and registrars to build integrations, participate in pilots, and contribute engineering expertise.</p>
            <a className={`button button-primary ${styles.buildButton}`} href={checklistsUrl} target="_blank" rel="noreferrer">Become an integration partner <ExternalArrow /></a>
            <p className="note">Technical participation is open to everyone and does not require financial sponsorship.</p>
          </div>
          <div className="col">
            <Eyebrow index="→" id="paths-heading">Start as a</Eyebrow>
            <ul className={`rows ${styles.paths}`} aria-labelledby="paths-heading">
              {integrationPaths.map((path, index) => (
                <li key={path.slug}>
                  <a className="row" href={`${githubUrl}/docs/blob/main/integration-checklists/${path.slug}-integration-checklist.md`} target="_blank" rel="noreferrer">
                    <span className="row-index">{String(index + 1).padStart(2, "0")}</span>
                    <span><span className={`row-title ${styles.pathTitle}`}>{path.role}</span><span className={styles.pathText}>{path.text}</span></span>
                    <ExternalArrow />
                  </a>
                </li>
              ))}
            </ul>
            <p className="note">Each path opens an integration checklist. <Link href="/participate/">Explore every participation path <Arrow /></Link></p>
          </div>
        </div>
      </section>

      <section className="band" id="ecosystem" aria-labelledby="recognition-heading">
        <div className="frame">
          <div className="section-head">
            <div>
              <Eyebrow index="04">Industry participation</Eyebrow>
              <h2 className="display" id="recognition-heading">Building together.</h2>
            </div>
            <p className="body">Technical contributions, integration collaboration, and industry participation to help make cross-provider operations easier.</p>
          </div>
          <IndustryParticipants />
          <div className="row-foot"><p className="note">* Industry participation does not imply implemented integrations.</p></div>
        </div>
      </section>

      <section className="band band-soft" id="administration-funding" aria-labelledby="administration-heading">
        <div className="frame">
          <div className={`section-head ${styles.fundingHead}`}>
            <div>
              <Eyebrow index="05">Administration &amp; funding</Eyebrow>
              <h2 className="display" id="administration-heading">Supporting the project.</h2>
            </div>
          </div>
          <div className={`cells ${styles.funding}`}>
            <article>
              <Eyebrow>Current nonprofit administrator</Eyebrow>
              <h3>Foundation for Agentic Networks</h3>
              <p>FAN provides the project’s current nonprofit administrative home.</p>
              <div className="text-links"><a className="text-link" href={fanUrl} target="_blank" rel="noreferrer">About FAN <ExternalArrow /></a></div>
            </article>
            <article>
              <Eyebrow>Crowdfunding channel</Eyebrow>
              <h3>Linux Foundation</h3>
              <p>Financial contributions can be made through Linux Foundation crowdfunding. The Linux Foundation is not the project administrator.</p>
              <div className="text-links">
                <a className="text-link" href={crowdfundingUrl} target="_blank" rel="noreferrer">Contribute <ExternalArrow /></a>
                <Link className="text-link" href="/sponsor/">About sponsorship <Arrow /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
