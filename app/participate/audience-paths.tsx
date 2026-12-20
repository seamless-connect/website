"use client";
import { useEffect, useState } from "react";
import styles from "./participate.module.css";
import { Eyebrow, ExternalArrow } from "../components/site-chrome";
const content = {
registries:{eyebrow:'For agent registries · DNS-based and non-DNS-based',title:'Connect agent setup to your registry.',body:'Help developers and agent operators get from setup to registration and discovery in one flow. Seamless Connect aims to coordinate the authorized domain and registry steps, and your registry doesn’t need to use DNS for it.',flow:'Configure an agent → Authorize setup → Publish to a registry → Agent is discoverable',build:'Pick one registry onboarding workflow. We’d agree on the metadata it needs, how authorization works, and how updates happen, then design the integration through DNS records, your registry API, or both.',extra:'Your identity, discovery, and trust models stay yours. Integration details are proposed work we’d design together.',cross:'Explore the developer path',next:'developers',cta:'Discuss a registry integration'},
registrars:{eyebrow:'For registrars',title:'A new path to domain buyers.',body:'Developers, applications, and agents could find and register domains through the registration service you already run. Your pricing and customer relationship stay with you. Seamless Connect aims to be the neutral layer that routes those requests to you.',flow:'Discover a domain → Choose a registrar → Register → Authorize setup',build:'Connect your existing registration API, agree on how discovery and purchase work, and test one real purchase end to end.',extra:'Also run DNS? You can take part as both a registrar and a Domain Connect provider.',cross:'Explore the DNS provider path',next:'dns',cta:'Discuss a registration integration'},
dns:{eyebrow:'For DNS providers',title:'Make authorized DNS automation easier to adopt.',body:'Become a Domain Connect integration partner. You keep control of authorization and of your DNS operations, and you help turn the standard into infrastructure people can use.',flow:'Service requests setup → User authorizes → Provider applies configuration',build:'Check Domain Connect compatibility, agree where authorization starts and stops and who runs what, then test a full setup together.',extra:'Also sell domains? We can join registration and DNS setup into one flow.',cross:'Explore the registrar path',next:'registrars',cta:'Discuss a provider integration'},
services:{eyebrow:'For service providers',title:'Less friction between signup and a working domain.',body:'Help customers connect a domain to your website, email, or app without copying DNS records by hand. The goal is lower onboarding and support costs, with one shared integration instead of separate work for each DNS provider.',flow:'Customer brings a domain → Authorizes DNS setup → Connects your service',build:'Pick one onboarding workflow, agree on what success looks like, and help test an integration as the infrastructure comes together.',extra:'Design partnership and financial sponsorship are separate ways to take part. You can do both.',cross:'Explore the developer path',next:'developers',cta:'Discuss an onboarding pilot'},
developers:{eyebrow:'For developers, domain owners & agents',title:'Work across providers without a new integration each time.',body:'Help shape the APIs, CLIs, and other ways people will reach the coordination service. Users approve specific operations, and agents act only within what was approved.',flow:'Choose a task → Authorize an operation → Coordinate with the provider',build:'Bring a real workflow, whether that’s registration, DNS configuration, or service setup. Tell us what you need and test the tooling as it lands.',extra:'The roadmap includes DNSSEC automation and agent bootstrapping with DNS-based and non-DNS-based registries. None of it is available as a command today.',cross:'Explore the agent registry path',next:'registries',cta:'Discuss your workflow'}};
type Role = keyof typeof content;
const roles: {id: Role; name: string; benefit: string}[] = [
{id:"services",name:"Service providers",benefit:"Faster customer onboarding"},
{id:"registrars",name:"Registrars",benefit:"Reach more domain buyers"},
{id:"dns",name:"DNS providers",benefit:"Adopt trusted automation"},
{id:"developers",name:"Developers & owners",benefit:"Work across providers"},
{id:"registries",name:"Agent registries",benefit:"Publish agents for discovery"}];
export default function AudiencePaths() {
 const [selected,setSelected]=useState<Role>("services");
 useEffect(()=>{const sync=()=>{const key=window.location.hash.slice(1);if(key in content)setSelected(key as Role);};sync();window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync);},[]);
 function select(role:Role){setSelected(role);window.history.replaceState(null,"",`#${role}`);}
 const c=content[selected];
 return <section className="band" id="participate" aria-labelledby="paths-heading">
 <div className="frame">
 <div className="section-head"><div><Eyebrow index="01">Participation paths</Eyebrow><h2 className="display" id="paths-heading">Choose your path.</h2></div><p className="body">Each path is a starting point for what we’d design and test together. The integration details are still proposals.</p></div>
 <div className={`cells ${styles.choices}`} role="group" aria-label="Choose your participation path">{roles.map((r,index)=><button key={r.id} type="button" aria-pressed={selected===r.id} aria-controls="audience-detail" onClick={()=>select(r.id)} className={styles.choice}><span className="row-index">{String(index+1).padStart(2,"0")}</span><strong>{r.name}</strong><span>{r.benefit}</span></button>)}</div>
 <article id="audience-detail" className={`split ${styles.detail}`} aria-live="polite">
  <div className="col"><Eyebrow index="→">{c.eyebrow}</Eyebrow><h3 className="display">{c.title}</h3><p className="body">{c.body}</p><p className={styles.flow}>{c.flow.split(" → ").map((step,index)=><span key={step}>{index>0&&<span className={styles.flowArrow} aria-hidden="true">→</span>}<span className={styles.flowStep}>{step}</span></span>)}</p></div>
  <div className="col"><Eyebrow>What we’d build together</Eyebrow><p className="body">{c.build}</p><p className="note">{c.extra} <button type="button" onClick={()=>select(c.next as Role)} className={styles.cross}>{c.cross} →</button></p><a className={`button button-primary ${styles.cta}`} href="https://www.linkedin.com/in/brian-toresdahl/" target="_blank" rel="noreferrer">{c.cta} <ExternalArrow /></a></div>
 </article>
 </div>
 </section>;
}
