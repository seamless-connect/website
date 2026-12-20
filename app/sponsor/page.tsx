import type { Metadata } from "next";
import Link from "next/link";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { crowdfundingUrl, Eyebrow, ExternalArrow, PageHero, SiteFooter, SiteHeader } from "../components/site-chrome";
import IndustryParticipants from "../components/industry-participants";

export const metadata: Metadata = {
  alternates: {
    canonical: "/sponsor/",
  },
  title: "Sponsor Seamless Connect",
  description:
    "Help sustain neutral cross-provider infrastructure, starting with Domain Connect.",
};

const sourceUrl = "https://github.com/seamless-connect/website/blob/main/SPONSORS.md";

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function inlineMarkdown(value: string): ReactNode[] {
  return value
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }

      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        return href.startsWith("/") ? (
          <Link key={index} href={href}>{label}</Link>
        ) : (
          <a key={index} href={href} target="_blank" rel="noreferrer">
            {label} <ExternalArrow />
          </a>
        );
      }

      return part;
    });
}

function MarkdownDocument({ source }: { source: string }) {
  const lines = source.trim().split("\n");
  const blocks: ReactNode[] = [];

  for (let index = 0; index < lines.length; ) {
    const line = lines[index].trim();

    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("# ")) {
      index += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(<h2 key={index} id={slug(line.slice(3))}>{inlineMarkdown(line.slice(3))}</h2>);
      index += 1;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(<h3 key={index}>{inlineMarkdown(line.slice(4))}</h3>);
      index += 1;
      continue;
    }

    if (line.startsWith("- ")) {
      const items: ReactNode[] = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(
          <li key={index}>{inlineMarkdown(lines[index].trim().slice(2))}</li>,
        );
        index += 1;
      }
      blocks.push(<ul key={`list-${index}`}>{items}</ul>);
      continue;
    }

    if (
      line.startsWith("|") &&
      index + 1 < lines.length &&
      /^\|(?:\s*:?-+:?\s*\|)+$/.test(lines[index + 1].trim())
    ) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        rows.push(
          lines[index]
            .trim()
            .slice(1, -1)
            .split("|")
            .map((cell) => cell.trim()),
        );
        index += 1;
      }
      const [head, , ...body] = rows;
      blocks.push(
        <div className="table-scroll" key={`table-${index}`}>
          <table>
            <thead>
              <tr>
                {head.map((cell) => <th key={cell}>{inlineMarkdown(cell)}</th>)}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{inlineMarkdown(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const paragraph = [line];
    index += 1;
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,3} |- |\|)/.test(lines[index].trim())
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    blocks.push(<p key={`p-${index}`}>{inlineMarkdown(paragraph.join(" "))}</p>);
  }

  return <>{blocks}</>;
}

export default function SponsorsPage() {
  const markdown = readFileSync(path.join(process.cwd(), "SPONSORS.md"), "utf8");

  const [body, sponsors] = markdown.split("## Founding Sponsors");
  const companies = sponsors.split("\n").filter((line) => line.startsWith("- ")).map((line) => line.slice(2));

  const headings = body.split("\n").filter((line) => line.startsWith("## ")).map((line) => line.slice(3));

  return (
    <main>
      <SiteHeader current="sponsor" />

      <PageHero
        eyebrow="Sponsor Seamless Connect"
        title="Support the shared infrastructure."
        actions={<a className="button button-primary" href={crowdfundingUrl} target="_blank" rel="noreferrer">Contribute through Linux Foundation <ExternalArrow /></a>}
      >
        <p className="lede">Help sustain neutral cross-provider infrastructure, starting with Domain Connect.</p>
      </PageHero>

      <div className="band"><div className="frame doc">
        <aside className="doc-rail" aria-label="Sponsorship summary">
          <div className="doc-rail-inner">
            <Eyebrow>On this page</Eyebrow>
            <ol>
              {[...headings, "Founding Sponsors"].map((heading, index) => (
                <li key={heading}><a href={`#${slug(heading)}`}><span>{String(index + 1).padStart(2, "0")}</span><span>{heading}</span></a></li>
              ))}
            </ol>
          </div>
        </aside>
        <article className="prose">
          <MarkdownDocument source={body} />
        </article>
      </div></div>

      <section className="band" aria-labelledby="founding-sponsors">
        <div className="frame">
          <div className="section-head">
            <div>
              <Eyebrow index="→">Recognition</Eyebrow>
              <h2 className="display" id="founding-sponsors">Founding Sponsors</h2>
            </div>
            <p className="body">Organizations supporting the project from the start.</p>
          </div>
          <IndustryParticipants companies={companies} label="Founding sponsors" />
          <div className="row-foot source-row">
            <p className="note">* Industry participation does not imply implemented integrations.</p>
            <a className="note" href={sourceUrl} target="_blank" rel="noreferrer">View this page&apos;s source on GitHub <ExternalArrow /></a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
