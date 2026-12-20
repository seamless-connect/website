"use client";
import { useEffect, useState } from "react";
import styles from "./participate.module.css";
import { Eyebrow, ExternalArrow } from "../components/site-chrome";
const content = {
registries:{eyebrow:'For agent registries · DNS-based and non-DNS-based',title:'Connect agent setup to your registry.',body:'Help developers and agent operators move from setup to registration and discovery. Seamless Connect aims to coordinate authorized domain operations and registry interactions without requiring every registry to use DNS.',flow:'Configure an agent → Authorize setup → Publish to a registry → Enable discovery',build:'Choose a registry onboarding workflow. Define the required metadata, authorization and update lifecycle, then design an integration through DNS records, registry APIs or both.',extra:'Registries retain their own identity, discovery and trust models. Integration details are proposed work to design together.',cross:'Explore the developer path',next:'developers',cta:'Discuss a registry integration'},
registrars:{eyebrow:'For registrars',title:'A new path to domain buyers.',body:'Help developers, applications and agents discover and register domains through your existing offering. You keep your pricing and customer relationship; Seamless Connect aims to provide the neutral distribution layer.',flow:'Discover a domain → Choose a registrar → Register → Authorize setup',build:'Design an integration with your existing registration API, agree on discovery and purchase flows, and validate a concrete buyer journey.',extra:'Also manage DNS? Participate as both a registrar and a Domain Connect provider.',cross:'Explore the DNS provider path',next:'dns',cta:'Discuss a registration integration'},
dns:{eyebrow:'For DNS providers',title:'Make authorized automation easier to adopt.',body:'Work with Seamless Connect as a trusted Domain Connect integration partner. Help turn standards into usable shared infrastructure while retaining control of authorization and DNS operations.',flow:'Service requests setup → User authorizes → Provider applies configuration',build:'Validate Domain Connect compatibility, define authorization boundaries and operational responsibilities, and test end-to-end setup together.',extra:'Also sell domains? Connect the registration and configuration journeys.',cross:'Explore the registrar path',next:'registrars',cta:'Discuss a provider integration'},
services:{eyebrow:'For service providers',title:'Less friction between signup and a working domain.',body:'Help customers connect domains to your website, email or application. The goal is to lower onboarding and support costs through shared infrastructure instead of repeated provider-specific work.',flow:'Customer brings a domain → Authorizes DNS setup → Connects your service',build:'Choose one onboarding workflow, define success criteria and help validate an integration as the infrastructure develops.',extra:'Design partnership and financial sponsorship are separate ways to participate—and can go together.',cross:'Explore the developer path',next:'developers',cta:'Discuss an onboarding pilot'},
developers:{eyebrow:'For developers, domain owners & agents',title:'One toolkit. Multiple providers.',body:'Help shape APIs, CLIs and other ways to access the neutral cross-provider coordination service. Users authorize specific operations; agents act within those permissions.',flow:'Choose a task → Authorize an operation → Coordinate with the provider',build:'Bring a real workflow for registration, DNS configuration or service setup. Contribute requirements and test tooling as it becomes available.',extra:'The roadmap includes DNSSEC automation and agent bootstrapping with DNS-based and non-DNS-based registries. These are development directions, not available commands.',cross:'Explore the agent registry path',next:'registries',cta:'Discuss your workflow'}};
type Role = keyof typeof content;
const roles: {id: Role; name: string; benefit: string}[] = [
{id:"services",name:"Service providers",benefit:"Simplify customer onboarding"},
{id:"registrars",name:"Registrars",benefit:"Reach more domain buyers"},
{id:"dns",name:"DNS providers",benefit:"Enable trusted automation"},
{id:"developers",name:"Developers & owners",benefit:"Coordinate across providers"},
{id:"registries",name:"Agent registries",benefit:"Connect agent onboarding"}];
export default function AudiencePaths() {
 const [selected,setSelected]=useState<Role>("services");
 useEffect(()=>{const sync=()=>{const key=window.location.hash.slice(1);if(key in content)setSelected(key as Role);};sync();window.addEventListener("hashchange",sync);return()=>window.removeEventListener("hashchange",sync);},[]);
 function select(role:Role){setSelected(role);window.history.replaceState(null,"",`#${role}`);}
 const c=content[selected];
 return <section className="band" id="participate" aria-labelledby="paths-heading">
 <div className="frame">
 <div className="section-head"><div><Eyebrow index="01">Participation paths</Eyebrow><h2 className="display" id="paths-heading">Choose your path.</h2></div><p className="body">Each path describes what we’d design and validate together. Integration details are proposed work.</p></div>
 <div className={`cells ${styles.choices}`} role="group" aria-label="Choose your participation path">{roles.map((r,index)=><button key={r.id} type="button" aria-pressed={selected===r.id} aria-controls="audience-detail" onClick={()=>select(r.id)} className={styles.choice}><span className="row-index">{String(index+1).padStart(2,"0")}</span><strong>{r.name}</strong><span>{r.benefit}</span></button>)}</div>
 <article id="audience-detail" className={`split ${styles.detail}`} aria-live="polite">
  <div className="col"><Eyebrow index="→">{c.eyebrow}</Eyebrow><h3 className="display">{c.title}</h3><p className="body">{c.body}</p><p className={styles.flow}>{c.flow.split(" → ").map((step,index)=><span key={step}>{index>0&&<span className={styles.flowArrow} aria-hidden="true">→</span>}<span className={styles.flowStep}>{step}</span></span>)}</p></div>
  <div className="col"><Eyebrow>What we’d build together</Eyebrow><p className="body">{c.build}</p><p className="note">{c.extra} <button type="button" onClick={()=>select(c.next as Role)} className={styles.cross}>{c.cross} →</button></p><a className={`button button-primary ${styles.cta}`} href="https://www.linkedin.com/in/brian-toresdahl/" target="_blank" rel="noreferrer">{c.cta} <ExternalArrow /></a></div>
 </article>
 </div>
 </section>;
}
