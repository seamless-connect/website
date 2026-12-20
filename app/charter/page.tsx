import type { Metadata } from "next";
import { Eyebrow, ExternalArrow, PageHero, SiteFooter, SiteHeader } from "../components/site-chrome";

const charterUrl =
  "https://github.com/seamless-connect/spec/blob/main/governance/CHARTER.md";

export const metadata: Metadata = {
  alternates: {
    canonical: "/charter/",
  },
  title: "Project Charter | Seamless Connect",
  description:
    "The mission, scope, operating principles, and administrative home of Seamless Connect.",
};

const charterPrinciples = [
  "Focuses initially on domains, DNS, DNSSEC, service onboarding, delegation, discovery, and related coordination.",
  "Supports both human-initiated and machine-initiated workflows.",
  "Favors open standards, interoperable implementations, and portable integration patterns.",
  "Remains neutral among competing providers and platforms.",
  "Keeps technical participation open regardless of financial sponsorship.",
  "Separates technical decision-making from funding influence.",
  "Supports shared infrastructure where it can reduce duplicated integrations and ecosystem friction.",
  "May expand into adjacent Internet coordination problems when there is a clear interoperability need.",
];

export default function CharterPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero eyebrow="Project charter" title={<>Open infrastructure for cross-provider Internet coordination<em>.</em></>}>
        <p className="lede">The mission, scope, operating principles, and administrative home of Seamless Connect.</p>
      </PageHero>

      <div className="band"><div className="frame doc">
        <aside className="doc-rail" aria-label="Charter summary">
          <div className="doc-rail-inner">
            <Eyebrow>On this page</Eyebrow>
            <ol>
              <li><a href="#overview"><span>01</span><span>Overview</span></a></li>
              <li><a href="#establishes"><span>02</span><span>What the charter establishes</span></a></li>
              <li><a href="#governance"><span>03</span><span>Governance and administrative home</span></a></li>
              <li><a href="#full-charter"><span>04</span><span>Read the full charter</span></a></li>
            </ol>
          </div>
        </aside>

        <article className="prose">
          <h2 id="overview" className="visually-hidden">Project Charter</h2>
          <p>
            Seamless Connect is an open infrastructure project for coordinating
            operations between independently operated Internet services.
          </p>
          <p>
            Its initial focus is domain and DNS-related operations: helping service
            providers, DNS providers, registrars, registries, and other infrastructure
            operators securely coordinate changes without requiring bespoke
            integrations between every participant.
          </p>
          <p>
            The project is designed as shared Internet infrastructure for both
            conventional cloud services and emerging agentic services.
          </p>

          <h2 id="establishes">What the charter establishes</h2>
          <p>
            The Seamless Connect charter defines the project&apos;s mission, scope, and
            operating principles. In particular, it establishes that Seamless Connect:
          </p>
          <ol className="rows">
            {charterPrinciples.map((principle, index) => (
              <li className="row" key={principle}>
                <span className="row-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{principle}</span>
              </li>
            ))}
          </ol>

          <h2 id="governance">Governance and administrative home</h2>
          <p>
            Seamless Connect is currently hosted and governed administratively by the
            Foundation for Agentic Networks (FAN), a 501(c)(3) nonprofit.
          </p>
          <p>
            Its long-term administrative home is intentionally not fixed. As the
            community grows, members may choose to remain within FAN, move to the Linux
            Foundation, or adopt another neutral structure based on the needs and
            preferences of the project community.
          </p>

          <aside className="callout" aria-labelledby="full-charter">
            <Eyebrow index="→">Canonical source</Eyebrow>
            <h2 id="full-charter">Read the full charter</h2>
            <p>
              The complete charter, including technical governance, funding principles,
              standards participation, project assets, and amendment procedures, is
              maintained publicly in the Seamless Connect GitHub repository.
            </p>
            <a className="button button-primary" href={charterUrl} target="_blank" rel="noreferrer">
              Read the full charter on GitHub <ExternalArrow />
            </a>
          </aside>

          <p className="source-note">
            <span>Community governance</span>
            <a href={charterUrl} target="_blank" rel="noreferrer">
              Propose and review changes in the public repository <ExternalArrow />
            </a>
          </p>
        </article>
      </div></div>

      <SiteFooter />
    </main>
  );
}
