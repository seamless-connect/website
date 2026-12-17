import Link from "next/link";
import { SiteHeader, SiteFooter } from "../../components/site-chrome";
import styles from "../announcements.module.css";

export const metadata = {
  title: "Seamless Connect’s first engineering roadmap",
  alternates: { canonical: "/announcements/first-engineering-roadmap/" },
  description: "Our first engineering priorities include a Domain Connect proxy, open-source Go libraries and a template verification service.",
};

export default function RoadmapAnnouncement() {
  return (
    <main id="top">
      <SiteHeader page="sponsors" />
      <article className={styles.story}>
        <Link href="/announcements/">← Announcements</Link>
        <h1>Seamless Connect’s first engineering roadmap</h1>
        <time dateTime="2026-12-17">December 17, 2026</time>
        <p>This week, Alex Bouma, Pawel Kowalik and Brian Toresdahl met to work through the first engineering roadmap for Seamless Connect, a nonprofit, open-source utility to make domains and agents easier to adopt and operate.</p>
        <p>The broader goal of the project is to coordinate across services to automate DNS configuration, DNSSEC, domain registration and agent registration. We’re starting with Domain Connect.</p>
        <p>As shared infrastructure, Seamless Connect connects two sides of the ecosystem:</p>
        <ul>
          <li><strong>Requesters</strong> — Users, service providers and AI agents that need to configure domains.</li>
          <li><strong>Providers</strong> — DNS providers and registrars that receive, authorize and fulfill those requests.</li>
        </ul>
        <p>Our goal is for participants on either side to integrate once and reach the other side of the ecosystem.</p>
        <h2>What we’re building first</h2>
        <h3>Domain Connect proxy</h3>
        <p>For <strong>service providers</strong>, a single integration that extends automated DNS configuration coverage across multiple DNS providers.</p>
        <p>For <strong>DNS providers</strong>, a way to support Domain Connect through existing OAuth and API capabilities, without having to implement the protocol themselves.</p>
        <h3>Open-source Go libraries</h3>
        <p>Reusable implementations of Domain Connect discovery, template processing and DNS record application for developers on both sides.</p>
        <p>Pawel has been developing a language-independent compliance test suite aligned with the IETF draft to validate these implementations.</p>
        <h3>Template verification service</h3>
        <p>For <strong>service providers</strong>, a streamlined way to submit templates and understand compatibility across DNS providers.</p>
        <p>For <strong>DNS providers</strong>, a shared service to automate template intake, verification, policy enforcement and ongoing maintenance.</p>
        <h2>Get involved</h2>
        <p>We’re interested in hearing from DNS providers and service providers who would like to participate in early integrations, as well as engineers who would like to contribute to any of the above.</p>
        <p>Join us in the <a href="https://bit.ly/join-domain-connect-slack-new">Domain Connect Slack community</a>.</p>
        <p><a href="https://github.com/seamless-connect">GitHub</a> · <a href="https://crowdfunding.linuxfoundation.org/initiatives/seamless-connect">Sponsor through the Linux Foundation</a></p>
      </article>
      <SiteFooter page="sponsors" />
    </main>
  );
}
