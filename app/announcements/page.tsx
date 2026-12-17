import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/site-chrome";
import styles from "./announcements.module.css";

export const metadata = {
  title: "Announcements | Seamless Connect",
  alternates: { canonical: "/announcements/" },
  description: "News and project updates from Seamless Connect.",
};

export default function Announcements() {
  return (
    <main id="top">
      <SiteHeader page="sponsors" />
      <article className={styles.story}>
        <h1>Announcements</h1>
        <time dateTime="2026-12-17">December 17, 2026</time>
        <h2><Link href="/announcements/first-engineering-roadmap/">Seamless Connect’s first engineering roadmap</Link></h2>
        <p>We’re starting with a Domain Connect proxy, open-source Go libraries and a template verification service.</p>
      </article>
      <SiteFooter page="sponsors" />
    </main>
  );
}
