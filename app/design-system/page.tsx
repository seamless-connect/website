import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Arrow, Eyebrow, ExternalArrow, SiteFooter, SiteHeader } from "../components/site-chrome";
import Icon from "../components/principle-icon";
import SeamlineMark from "../components/seamline-mark";
import styles from "./design-system.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/design-system/" },
  title: "Design system | Seamless Connect",
  description: "Logo, color, type, space and components for every Seamless Connect screen.",
};

const iris = [
  ["50", "#F3F1FF"], ["100", "#E6E2FF"], ["200", "#CDC5FF"], ["300", "#B3A8FF"], ["400", "#9B8CFF"],
  ["500", "#8270FB"], ["600", "#6A55F5"], ["700", "#5641D6"], ["800", "#3F30A3"], ["900", "#2A2070"],
];
const ink = [["ink", "#090C10"], ["ink-2", "#0F141A"], ["ink-3", "#151B23"], ["line", "#2A3440"], ["dim", "#5D6877"], ["mute", "#8C97A6"], ["text", "#E9EDF2"]];
const paper = [["paper", "#FFFFFF"], ["paper-2", "#F4F6F8"], ["line", "#E1E5EA"], ["dim", "#8A939E"], ["mute", "#56616E"], ["text", "#0A0D12"]];
const status = [
  { name: "success", colors: ["#34D399", "#047857"] },
  { name: "warning", colors: ["#FBBF24", "#B45309"] },
  { name: "danger", colors: ["#FF6B81", "#D92D4A"] },
  { name: "info", colors: ["#9B8CFF", "#6A55F5"], note: "= iris" },
];
const syntax = [
  { name: "keys", colors: ["#8FB7FF"] },
  { name: "strings", colors: ["#B3A8FF"], note: "#B3A8FF · iris-300" },
  { name: "numbers", colors: ["#F0B37E"] },
  { name: "comments", colors: ["#5D6877"], note: "#5D6877 · dim" },
];
const scale: { name: string; spec: string; sample: ReactNode; className: string }[] = [
  { name: "display", spec: "62 / 1.0 · 600 · −2.4", sample: "Made seamless.", className: styles.tDisplay },
  { name: "heading-1", spec: "42 / 1.06 · 600 · −1.3", sample: "Integrate once.", className: styles.tH1 },
  { name: "heading-2", spec: "24 / 1.2 · 600 · −0.6", sample: "Interoperable by default", className: styles.tH2 },
  { name: "lede", spec: "19 / 1.5 · 400", sample: "A neutral coordination layer between providers.", className: styles.tLede },
  { name: "body", spec: "16 / 1.6 · 400", sample: "Every provider keeps authority over authorization, policy, and execution.", className: styles.tBody },
  { name: "small", spec: "14 / 1.5 · 400", sample: "Availability depends on participating provider integrations.", className: styles.tSmall },
  { name: "eyebrow", spec: "mono 12 · +0.04em", sample: <><b>02</b>open infrastructure</>, className: styles.tEyebrow },
  { name: "code", spec: "mono 12.5 / 1.75 · 400", sample: <><span className="tok-prompt">$</span> dig +short TXT _domainconnect.example.com</>, className: styles.tCode },
];
const spacing = [4, 8, 12, 16, 24, 32, 40, 48, 64, 96];
const radii = [["4", "pill, tag", 4], ["6", "button, input", 6], ["8", "card, code window", 8], ["1.25 / 16", "logo tile only", 20]] as const;

function Tag({ children }: { children: ReactNode }) {
  return <p className={styles.tag}>{children}</p>;
}

function SectionHead({ id, index, title, children }: { id: string; index: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.head}>
      <div><Eyebrow index={index}>{id}</Eyebrow><h2 className="display">{title}</h2></div>
      <p className="body">{children}</p>
    </div>
  );
}

function Ramp({ swatches, keys = [] }: { swatches: readonly (readonly string[])[]; keys?: string[] }) {
  return (
    <div className={styles.ramp}>
      {swatches.map(([name, hex]) => {
        const light = parseInt(hex.slice(1, 3), 16) * 0.299 + parseInt(hex.slice(3, 5), 16) * 0.587 + parseInt(hex.slice(5, 7), 16) * 0.114 > 140;
        return (
          <div key={name + hex} className={keys.includes(name) ? styles.key : undefined} style={{ background: hex, color: light ? "#0a0d12" : "#ffffff" }}>
            <b>{name}</b>{hex}
          </div>
        );
      })}
    </div>
  );
}

function Chips({ items }: { items: { name: string; colors: string[]; note?: string }[] }) {
  return (
    <div className={styles.chips}>
      {items.map((item) => (
        <div key={item.name}>
          <i>{item.colors.map((color) => <span key={color} style={{ background: color }} />)}</i>
          <b>{item.name}</b>{item.note ?? item.colors.join(" · ")}
        </div>
      ))}
    </div>
  );
}

function ButtonSpecimens() {
  return (
    <>
      <div className={styles.specimens}>
        <span className="button button-primary">Explore GitHub <ExternalArrow /></span>
        <span className="button button-ghost">See use cases <Arrow /></span>
      </div>
      <div className={styles.specimens}>
        <span className={`button button-primary button-small ${styles.forceHover}`}>Become a partner <ExternalArrow /></span>
        <span className="button button-ghost button-small">GitHub <ExternalArrow /></span>
        <button className="button button-primary button-small" type="button" disabled>Submit</button>
        <span className="text-link">Read the charter <Arrow /></span>
      </div>
    </>
  );
}

function PillSpecimens() {
  return (
    <div className={styles.specimens}>
      <span className="pill pill-accent">initial focus</span>
      <span className="pill">proposed</span>
      <span className="pill pill-success">✓ live</span>
      <span className="pill pill-warning">pending consent</span>
      <span className="pill pill-danger">failed</span>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <main>
      <SiteHeader />
      <div className={styles.sheet}>
        <div className={`frame ${styles.column}`}>
          <section className={`on-ink ${styles.sheetHead}`} id="top">
            <div>
              <Eyebrow index="v1.0">seamless/connect · design system</Eyebrow>
              <h1>Ink, paper<br />and one iris<em>.</em></h1>
            </div>
            <div>
              <p className={styles.idea}><strong>The kit for every Seamless Connect screen.</strong> Ink and paper bands, a 40px grid, and mono for anything technical. Iris is the only accent, and it marks actions and the seam.</p>
              <nav className={styles.toc} aria-label="Design system sections">
                {["logo", "color", "type", "space", "components"].map((name, index) => <a key={name} href={`#${name}`}><b>{String(index + 1).padStart(2, "0")}</b>{name}</a>)}
              </nav>
            </div>
          </section>

          <section className="on-ink" id="logo" aria-labelledby="logo-title">
            <SectionHead id="logo" index="01" title={<span id="logo-title">Two halves.<br />One seam.</span>}>
              The Seamline mark is two halves of a 16px tile split by an S-shaped seam. Ink or paper on top. Iris below, on the side that connects. The wordmark is lowercase with a mono slash.
            </SectionHead>
            <div className={styles.lockups}>
              <div className={`${styles.panel} ${styles.panelInk2}`}>
                <Tag>primary lockup, on ink</Tag>
                <div className={styles.lockup}><SeamlineMark size={56} className={styles.onInk2} label="Seamless Connect" /><span className={styles.wordmarkLarge} aria-hidden="true">seamless<span className="wordmark-slash">/</span>connect</span></div>
              </div>
              <div className={`${styles.panel} ${styles.panelPaper}`}>
                <Tag>primary lockup, on paper</Tag>
                <div className={styles.lockup}><SeamlineMark size={56} label="Seamless Connect" /><span className={styles.wordmarkLarge} aria-hidden="true">seamless<span className="wordmark-slash">/</span>connect</span></div>
              </div>
            </div>
            <div className={styles.logoDetail}>
              <div className={`${styles.panel} ${styles.clearspace}`}>
                <Tag>clear space = ¼ mark</Tag>
                <div className={styles.clearBox}>
                  <SeamlineMark size={160} seam={0.4} />
                  <span className={styles.clearTop} aria-hidden="true">x</span>
                  <span className={styles.clearLeft} aria-hidden="true">x</span>
                </div>
                <p className={styles.caption}><strong>Keep x clear on every side.</strong><br />Min 16px on screen · 6mm in print.</p>
              </div>
              <div className={styles.variants}>
                <div><Tag>wordmark only, nav</Tag><div className={`${styles.stage} ${styles.stageInk}`}><span className={styles.wordmarkSmall}>seamless<span className="wordmark-slash">/</span>connect</span></div><p><strong>Header and footer.</strong> 18 to 20px, 650 weight.</p></div>
                <div><Tag>wordmark only, paper</Tag><div className={`${styles.stage} ${styles.stagePaper}`}><span className={styles.wordmarkSmall}>seamless<span className="wordmark-slash">/</span>connect</span></div><p><strong>Docs and print.</strong> Slash in deep iris.</p></div>
                <div><Tag>app icon</Tag><div className={`${styles.stage} ${styles.stageInk}`}><SeamlineMark size={64} seam={0.75} className={styles.onInk2} /><SeamlineMark size={32} className={styles.onInk2} /><SeamlineMark size={16} seam={1} className={styles.onInk2} /></div><p><strong>Favicon and avatar.</strong> 64 / 32 / 16.</p></div>
                <div><Tag>one color, ink</Tag><div className={`${styles.stage} ${styles.stagePaper}`}><SeamlineMark size={48} seam={1} className={styles.monoInk} /></div><p><strong>Print and stamps.</strong> One color, and the seam still reads.</p></div>
                <div><Tag>one color, paper</Tag><div className={`${styles.stage} ${styles.stageInk}`}><SeamlineMark size={48} seam={1} className={styles.monoPaper} /></div><p><strong>On photos and video.</strong> Always on a dark plate.</p></div>
                <div><Tag>one color, on iris</Tag><div className={`${styles.stage} ${styles.stageIris}`}><SeamlineMark size={48} seam={1} className={styles.monoOnIris} /></div><p><strong>Stickers and swag.</strong> Ink mark on iris.</p></div>
              </div>
            </div>
          </section>

          <section className="on-ink" id="color" aria-label="Color">
            <SectionHead id="color" index="02" title={<>Mostly ink and paper.<br />Iris where it counts.</>}>
              Neutrals cover almost every surface. Iris marks the one thing to do next: a primary action, the active tab, the slash, the seam. Never more than one iris action per view.
            </SectionHead>
            <div className={styles.colorBlock}>
              <p className={styles.colorLabel}><b>iris, accent</b><span>400 on ink · 600 on paper</span></p>
              <Ramp swatches={iris} keys={["400", "600"]} />
            </div>
            <div className={`${styles.colorBlock} ${styles.colorTwo}`}>
              <div><p className={styles.colorLabel}><b>ink, dark surfaces</b><span>hero, code, footer</span></p><Ramp swatches={ink} /></div>
              <div><p className={styles.colorLabel}><b>paper, light surfaces</b><span>content, docs</span></p><Ramp swatches={paper} /></div>
            </div>
            <div className={`${styles.colorBlock} ${styles.colorTwo} ${styles.colorLast}`}>
              <div><p className={styles.colorLabel}><b>status, on ink · on paper</b><span>states only, never decoration</span></p><Chips items={status} /></div>
              <div><p className={styles.colorLabel}><b>syntax, code and terminal</b><span>JetBrains Mono</span></p><Chips items={syntax} /></div>
            </div>
          </section>

          <section className={styles.paperSection} id="type" aria-label="Typography">
            <SectionHead id="typography" index="03" title={<>Tight sans for ideas.<br />Mono for the machine.</>}>
              Inter Tight sets everything people read. JetBrains Mono sets everything a machine would: labels, indices, record types, paths, code. Headings are sentence case and end in a full stop.
            </SectionHead>
            <div className={styles.families}>
              <div><Tag>sans, Inter Tight · 400 500 600</Tag><p className={styles.bigSans} aria-hidden="true">Aa Gg 12</p><p><strong>Headings, body, buttons.</strong> Tracking tightens as size grows, from −0.1px at 15px to −2.6px at 64px.</p></div>
              <div><Tag>mono, JetBrains Mono · 400 500 600</Tag><p className={styles.bigMono} aria-hidden="true">{"{ } / 0x"}</p><p><strong>Eyebrows, labels, code, data.</strong> Never above 13px outside code blocks. Lowercase, +0.04em on eyebrows.</p></div>
            </div>
            <ul className={styles.scale}>
              {scale.map((step) => (
                <li key={step.name}><span className={styles.scaleName}>{step.name}</span><span className={step.className}>{step.sample}</span><span className={styles.scaleSpec}>{step.spec}</span></li>
              ))}
            </ul>
          </section>

          <section className="on-ink" id="space" aria-label="Space, shape and grid">
            <SectionHead id="space, shape, grid" index="04" title="Built on a ruled page.">
              A 1120px column with hairline edges, cells split by 1px rules instead of shadows. Spacing steps in 4px increments, and sections get 96px of padding.
            </SectionHead>
            <div className={styles.spaceCols}>
              <div>
                <Tag>spacing, 4px base</Tag>
                <div className={styles.bars}>{spacing.map((step) => <div key={step}><i style={{ height: step }} />{step}</div>)}</div>
                <p className={styles.ruleNote}><strong>64</strong> page gutter · <strong>96</strong> section padding · <strong>40</strong> cell padding · <strong>12</strong> between buttons.</p>
              </div>
              <div>
                <Tag>radius</Tag>
                <div className={styles.radii}>{radii.map(([value, use, radius]) => <div key={value} style={{ borderRadius: radius }}><b>{value}</b>{use}</div>)}</div>
              </div>
              <div>
                <Tag>surface, the 40px grid</Tag>
                <div className={styles.gridBox} aria-hidden="true" />
                <p className={styles.ruleNote}><strong>Grid on ink only,</strong> behind heroes, with one soft iris glow from a corner. No shadows anywhere.</p>
              </div>
            </div>
          </section>

          <section id="components" aria-label="Components">
            <div className="on-ink">
              <SectionHead id="components" index="05" title={<>The parts every<br />screen is made of.</>}>
                Each part, on ink and on paper. Buttons say a verb and point where they go: ↗ leaves the site, → stays on it.
              </SectionHead>
            </div>
            <div className={styles.compare}>
              <div className={`on-ink ${styles.cell}`}><Tag>button, on ink · default · hover · disabled</Tag><ButtonSpecimens /></div>
              <div className={`${styles.cell} ${styles.cellPaper}`}><Tag>button, on paper · default · hover · disabled</Tag><ButtonSpecimens /></div>
            </div>
            <div className={styles.compare}>
              <div className={`on-ink ${styles.cell}`}>
                <Tag>tags and inputs, on ink</Tag>
                <PillSpecimens />
                <div className={styles.fields}>
                  <div className="field"><label htmlFor="ds-domain-ink">Domain</label><input id="ds-domain-ink" className="input is-focus" defaultValue="example.com" /><span className="hint">we’ll detect the DNS provider</span></div>
                  <div className="field"><label htmlFor="ds-template-ink">Template ID</label><input id="ds-template-ink" className="input" defaultValue="mx_setup" aria-invalid="true" aria-describedby="ds-template-hint" /><span className="hint hint-error" id="ds-template-hint">use kebab-case: mx-setup</span></div>
                </div>
              </div>
              <div className={`${styles.cell} ${styles.cellPaper}`}>
                <Tag>tags and inputs, on paper</Tag>
                <PillSpecimens />
                <div className={styles.fields}>
                  <div className="field"><label htmlFor="ds-domain-paper">Domain</label><input id="ds-domain-paper" className="input is-focus" defaultValue="example.com" /><span className="hint">we’ll detect the DNS provider</span></div>
                  <div className="field"><label htmlFor="ds-provider-paper">Provider ID</label><input id="ds-provider-paper" className="input" placeholder="mailhost.example" /><span className="hint">the service provider’s domain</span></div>
                </div>
              </div>
            </div>
            <div className={styles.compare}>
              <div className={`on-ink ${styles.cell}`}>
                <Tag>banner · code window · terminal, ink only</Tag>
                <div className={styles.bannerSample}><span><span className="banner-tag">[new]</span><strong>Crowdfunding is open.</strong></span><span className={styles.bannerLink}>Support the project <ExternalArrow /></span></div>
                <div className="window">
                  <div className="window-bar"><div className="window-tabs"><span className="is-active">mx-setup.json</span><span>README.md</span></div><span>Domain Connect</span></div>
                  <pre><code>
                    <span className="tok-ln">1</span>{"{\n"}
                    <span className="tok-ln">2</span>{"  "}<span className="tok-key">&quot;providerId&quot;</span>: <span className="tok-str">&quot;mailhost.example&quot;</span>,{"\n"}
                    <span className="tok-ln">3</span>{"  "}<span className="tok-key">&quot;priority&quot;</span>: <span className="tok-num">10</span>{"\n"}
                    <span className="tok-ln">4</span>{"}"}
                  </code></pre>
                </div>
                <div className="window">
                  <div className="window-bar"><span>zsh</span><span>dns lookup</span></div>
                  <pre><code>
                    <span className="tok-prompt">$</span> <span className="tok-text">dig +short TXT _domainconnect.example.com</span>{"\n"}
                    <span className="tok-str">&quot;domainconnect.dnsprovider.example&quot;</span>{"\n"}
                    <span className="tok-dim"># the DNS provider’s Domain Connect host</span>
                  </code></pre>
                </div>
              </div>
              <div className={`${styles.cell} ${styles.cellPaper}`}>
                <Tag>list row · card, paper</Tag>
                <ul className="rows">
                  <li className="row"><span className="row-index">01</span><span className="row-title">DNS configuration<small>via Domain Connect</small></span><span className="pill pill-accent">initial focus</span></li>
                  <li className="row"><span className="row-index">02</span><span className="row-title">Primary / secondary DNS</span><span className="pill">proposed</span></li>
                  <li className="row"><span className="row-index">03</span><span className="row-title">Service provider<small>Less friction between signup and a working domain.</small></span><Arrow /></li>
                </ul>
                <div className={styles.card}>
                  <div className={styles.cardTop}><span>principle.02</span><Icon kind="people" /></div>
                  <h3>Neutral</h3>
                  <p>Works across competing providers without favoring any of them.</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
