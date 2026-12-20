import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Eyebrow, ExternalArrow, githubUrl, PageHero, SiteFooter, SiteHeader } from "../components/site-chrome";
import IndustryParticipants from "../components/industry-participants";
import AudiencePaths from "./audience-paths";
import styles from "./participate.module.css";
export const metadata: Metadata = {
 title: "Build with Seamless Connect",
 description: "Help shape open infrastructure for registrars, DNS providers, service providers, developers and agent registries.",
 alternates: { canonical: "/participate/" },
 openGraph: { title: "Build with Seamless Connect", url: "https://seamlessconnect.org/participate/" }
};
const slackUrl = "https://bit.ly/join-domain-connect-slack-new";

export default function ParticipatePage() {
  return (
    <main>
      <SiteHeader current="participate" />
      <PageHero
        eyebrow="Open standards · Shared infrastructure"
        title={<>Domain operations,<br />working together<em>.</em></>}
        actions={<a className="button button-primary" href={slackUrl} target="_blank" rel="noreferrer">Join the Domain Connect Slack community <ExternalArrow /></a>}
      >
        <p className="lede">Help independently operated Internet services work together. We’re building neutral cross-provider coordination infrastructure, initially focused on DNS configuration through Domain Connect.</p>
        <p className={styles.context}>With participation from the core Domain Connect standards maintainers.</p>
        <p className={styles.status}><span>Early design</span><span>Free at the point of use</span><span>Community funded</span></p>
      </PageHero>

      <AudiencePaths />

      <section className="band band-soft" id="project-status" aria-label="Project status and funding model">
        <div className="frame split">
          <div className="col">
            <Eyebrow index="02">Where things stand</Eyebrow>
            <h2 className="display">Help shape what gets built.</h2>
            <p className="body">We’re in early design of the shared infrastructure and developer services. Registration distribution, provider integrations, DNSSEC automation and agent registry integrations—DNS-based and non-DNS-based—are proposed work, not a claim of production availability.</p>
            <p className="body">Design partners bring real workflows, help define requirements and validate integrations as they become available.</p>
            <div className="text-links"><Link className="text-link" href="/use-cases/">Explore use cases and protocols <Arrow /></Link></div>
          </div>
          <div className="col">
            <Eyebrow index="03">A public-good model</Eyebrow>
            <h2 className="display">Free use. Voluntary support.</h2>
            <p className="body">Inspired by Let’s Encrypt: nonprofit infrastructure sustained by organizations that benefit from it. Technical participation is independent of sponsorship.</p>
            <p className="body">The Foundation for Agentic Networks (FAN), a 501(c)(3) nonprofit, provides nonprofit administration. Sponsors can contribute through Linux Foundation crowdfunding; FAN is also an avenue for supporting academic research and development.</p>
            <div className="text-links"><Link className="text-link" href="/sponsor/">Support the buildout <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="band" id="community" aria-labelledby="community-heading">
        <div className="frame split">
          <div className="col">
            <Eyebrow index="04">Community</Eyebrow>
            <h2 className="display" id="community-heading">Join the conversation.</h2>
          </div>
          <div className="col">
            <p className="body">Seamless Connect starts with Domain Connect, so the conversation happens where that community already meets: the Domain Connect Slack. Registrars, DNS providers, service providers and developers can ask questions, compare implementations and follow the work as it takes shape.</p>
            <p className="body">Technical discussion of the project’s code and specification happens in the open on GitHub.</p>
            <div className="text-links">
              <a className="text-link" href={slackUrl} target="_blank" rel="noreferrer">Join the Domain Connect Slack <ExternalArrow /></a>
              <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">Follow along on GitHub <ExternalArrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-soft" aria-labelledby="support-heading">
        <div className="frame">
          <div className="section-head">
            <div>
              <Eyebrow index="05">Early support and participation</Eyebrow>
              <h2 className="display" id="support-heading">Building together.</h2>
            </div>
          </div>
          <IndustryParticipants />
          <div className="row-foot source-row">
            <p className="note">Updated October 19, 2026</p>
            <a className="note" href="https://github.com/seamless-connect/website/tree/main/app/participate">View page source</a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
