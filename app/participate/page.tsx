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
        <p className="lede">We’re building neutral infrastructure that lets independently run Internet services coordinate with each other. It’s initially focused on DNS configuration through Domain Connect.</p>
        <p className={styles.context}>The core Domain Connect standards maintainers are involved.</p>
        <p className={styles.status}><span>Early design</span><span>Free at the point of use</span><span>Community funded</span></p>
      </PageHero>

      <AudiencePaths />

      <section className="band band-soft" id="project-status" aria-label="Project status and funding model">
        <div className="frame split">
          <div className="col">
            <Eyebrow index="02">Where things stand</Eyebrow>
            <h2 className="display">Help shape what gets built.</h2>
            <p className="body">We’re early in designing the shared infrastructure and developer services. Registration distribution, provider integrations, DNSSEC automation, and integrations with DNS-based and non-DNS agent registries are all proposed work. We’re not claiming any of it is available in production.</p>
            <p className="body">Design partners bring a real workflow, help write the requirements, and test integrations as they’re built.</p>
            <div className="text-links"><Link className="text-link" href="/use-cases/">Explore use cases and protocols <Arrow /></Link></div>
          </div>
          <div className="col">
            <Eyebrow index="03">A public-good model</Eyebrow>
            <h2 className="display">Free use. Voluntary support.</h2>
            <p className="body">We borrowed parts of this from Let’s Encrypt, mainly the idea that organizations that benefit from nonprofit infrastructure help pay to keep it running. Technical participation is independent of sponsorship.</p>
            <p className="body">The Foundation for Agentic Networks (FAN), a 501(c)(3) nonprofit, handles administration. Sponsors can contribute through Linux Foundation crowdfunding. You can also support academic research and development through FAN.</p>
            <div className="text-links"><Link className="text-link" href="/sponsor/">Support the buildout <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="band" id="community" aria-labelledby="community-heading">
        <div className="frame split">
          <div className="col">
            <Eyebrow index="04">Community</Eyebrow>
            <h2 className="display" id="community-heading">Talk to us in Slack.</h2>
          </div>
          <div className="col">
            <p className="body">Seamless Connect starts with Domain Connect, so we talk in the Domain Connect Slack, where that community already is. Registrars, DNS providers, service providers, and developers ask questions there and compare implementations.</p>
            <p className="body">Discussion of the code and specification happens in public on GitHub.</p>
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
