import Link from "next/link";
import { Arrow, Eyebrow, PageHero, SiteFooter, SiteHeader } from "../components/site-chrome";
import { posts } from "./posts";
import styles from "./announcements.module.css";

export const metadata = {
  title: "Announcements | Seamless Connect",
  alternates: { canonical: "/announcements/" },
  description: "News and project updates from Seamless Connect.",
};

export default function Announcements() {
  return (
    <main>
      <SiteHeader current="announcements" />
      <PageHero eyebrow="Announcements" title={<>News and project updates<em>.</em></>}>
        <p className="lede">Engineering milestones, participation, and project news from Seamless Connect.</p>
      </PageHero>
      <section className="band" aria-labelledby="latest-heading">
        <div className="frame">
          <div className={styles.list}>
            <Eyebrow index="→" id="latest-heading">Latest</Eyebrow>
            <ol className="rows">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link className={`row ${styles.post}`} href={`/announcements/${post.slug}/`}>
                    <time className="row-index" dateTime={post.date}>{post.displayDate}</time>
                    <span><span className={`row-title ${styles.title}`}>{post.title}</span><span className={styles.summary}>{post.summary}</span></span>
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
