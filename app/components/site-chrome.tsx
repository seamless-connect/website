import Link from "next/link";
import type { ReactNode } from "react";
import MenuAutoClose from "./menu-auto-close";

export const githubUrl = "https://github.com/seamless-connect";
export const docsUrl = "https://github.com/seamless-connect/docs";
export const crowdfundingUrl = "https://crowdfunding.linuxfoundation.org/initiatives/seamless-connect";
export const fanUrl = "https://www.agenticnet.org/";

export function ExternalArrow() {
  return <span className="arrow" aria-hidden="true">↗︎</span>;
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

/** Mono section label: `<Eyebrow index="01">Use cases</Eyebrow>`. */
export function Eyebrow({ index, children, id }: { index?: string; children: ReactNode; id?: string }) {
  return <p className="eyebrow" id={id}>{index && <span className={index === "→" ? "eyebrow-index arrow" : "eyebrow-index"} aria-hidden="true">{index}</span>}{children}</p>;
}

export function Wordmark({ href = "/" }: { href?: string }) {
  return (
    <Link className="wordmark" href={href} aria-label="Seamless Connect home">
      seamless<span className="wordmark-slash" aria-hidden="true">/</span>connect
    </Link>
  );
}

type Section = "use-cases" | "participate" | "sponsor" | "announcements";

const navLinks: { label: string; href: string; section?: Section; external?: boolean }[] = [
  { label: "Use Cases", href: "/use-cases/", section: "use-cases" },
  { label: "Participate", href: "/participate/", section: "participate" },
  { label: "Sponsor", href: "/sponsor/", section: "sponsor" },
  { label: "Announcements", href: "/announcements/", section: "announcements" },
  { label: "Community", href: "/participate/#community" },
];

/** Site header, followed by the crowdfunding banner on every page except /sponsor/, which leads with the same ask. */
export function SiteHeader({ current }: { current?: Section | "home" }) {
  return (
    <>
    <header className="site-header band band-dark">
      <div className="frame">
        <Wordmark href={current === "home" ? "#top" : "/"} />
        {/* Below 860px the nav becomes a native popover: no JavaScript needed to open or close it. */}
        <button className="menu-button button button-ghost button-small" type="button" popoverTarget="site-menu">
          <span className="menu-open">Menu</span><span className="menu-close">Close</span>
          <span className="menu-icon" aria-hidden="true" />
        </button>
        <nav className="site-nav" id="site-menu" popover="auto" aria-label="Primary navigation">
          {navLinks.map(({ label, href, section, external }) =>
            external
              ? <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>
              : <Link key={label} href={href} aria-current={section && section === current ? "page" : undefined}>{label}</Link>,
          )}
          <a className="button button-ghost button-small" href={githubUrl} target="_blank" rel="noreferrer">GitHub <ExternalArrow /></a>
        </nav>
        <MenuAutoClose id="site-menu" />
      </div>
    </header>
    {current !== "sponsor" && <CrowdfundingBanner />}
    </>
  );
}

export function CrowdfundingBanner() {
  return (
    <aside className="banner band band-dark" aria-label="Crowdfunding announcement">
      <div className="frame">
        <p><span className="banner-tag" aria-hidden="true">[new]</span><strong>Crowdfunding is open through the Linux Foundation.</strong><span className="banner-more"> Help fund Seamless Connect.</span></p>
        <a href={crowdfundingUrl} target="_blank" rel="noreferrer">Support the project <ExternalArrow /></a>
      </div>
    </aside>
  );
}

const footerGroups: { title: string; links: [string, string][] }[] = [
  { title: "Project", links: [["Use Cases", "/use-cases/"], ["Announcements", "/announcements/"], ["Charter", "/charter/"], ["Funding principles", "/sponsor/"], ["Design system", "/design-system/"]] },
  { title: "Build", links: [["Integration guides", `${docsUrl}/tree/main/integration-checklists`], ["Documentation", docsUrl], ["Specification", `${githubUrl}/spec`], ["GitHub", githubUrl]] },
  { title: "Participate", links: [["Build with us", "/participate/"], ["Sponsor the project", "/sponsor/"], ["Contribute", githubUrl]] },
  { title: "Ecosystem", links: [["Domain Connect", "https://www.domainconnect.org/"], ["IETF DCONN", "https://datatracker.ietf.org/wg/dconn/about/"], ["Foundation for Agentic Networks", fanUrl], ["Identity Digital", "https://www.identity.digital/"]] },
];

export function SiteFooter() {
  return (
    <footer className="site-footer band band-dark">
      <div className="frame">
        <div className="footer-top">
          <div>
            <Wordmark />
            <p>Open infrastructure for a more interoperable Internet.</p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-labelledby={`footer-${group.title.toLowerCase()}`}>
              <h2 id={`footer-${group.title.toLowerCase()}`}>{group.title}</h2>
              <ul>
                {group.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("http")
                      ? <a href={href} target="_blank" rel="noreferrer">{label} <ExternalArrow /></a>
                      : <Link href={href}>{label}</Link>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-legal">
          <span>Seamless Connect is an open-source project hosted by the <a href={fanUrl} target="_blank" rel="noreferrer">Foundation for Agentic Networks (FAN)</a> under FAN&apos;s United States 501(c)(3) nonprofit governance. Technical participation and basic interoperability are open to everyone, with or without sponsorship.</span>
          <span>© 2026</span>
        </p>
      </div>
    </footer>
  );
}

/** Dark grid hero shared by every inner page. */
export function PageHero({ eyebrow, title, children, actions }: { eyebrow: string; title: ReactNode; children?: ReactNode; actions?: ReactNode }) {
  return (
    <section className="page-hero band band-dark grid-backdrop" id="top">
      <div className="frame">
        <Eyebrow index="//">{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {children}
        {actions && <div className="page-hero-actions">{actions}</div>}
      </div>
    </section>
  );
}
