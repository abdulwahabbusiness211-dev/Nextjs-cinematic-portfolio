"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SeoContent from "@/components/SeoContent";
import AWAssistant from "@/components/AWAssistant";

const capabilities = [
 ["01","Web experiences","Responsive websites and multi-page digital experiences built around clear structure and usability."],
 ["02","Interface design","Thoughtful layouts, visual systems and interactions that make digital products easier to understand."],
 ["03","Product thinking","Turning an early idea into a clear concept, useful flow and testable digital experience."],
 ["04","AI-assisted workflows","Exploring practical automation and AI-supported ways to make digital work more effective."]
];

export default function PortfolioHome() {
 return <main className="aw-site">
  <SeoContent/><div className="aw-grain" aria-hidden="true"/><Navbar/>
  <section className="aw-hero" aria-labelledby="aw-hero-title">
   <div className="aw-hero-grid" aria-hidden="true"/>
   <div className="aw-hero-layout">
    <div className="aw-hero-copy">
     <p className="aw-eyebrow"><span/>Student · Independent Digital Creator · Developer</p>
     <h1 id="aw-hero-title">Ideas, shaped<br/>into <em>digital</em><br/>experiences<span className="aw-period">.</span></h1>
     <p className="aw-hero-intro">I'm Abdul Wahab, a student from Pakistan who learns by building. I create websites, explore creative technology and turn ideas into considered digital experiences.</p>
     <div className="aw-hero-actions"><Link href="/projects" className="aw-button aw-button-primary">Explore selected work <span>↗</span></Link><Link href="/about" className="aw-button aw-button-quiet">A little about me <span>↗</span></Link></div>
     <div className="aw-hero-meta"><span><b>01</b> Independent builder</span><span><b>02</b> Learning by making</span><span><b>03</b> Pakistan</span></div>
    </div>
    <div className="aw-hero-art" aria-label="Abdul Wahab monogram artwork">
     <div className="aw-art-top"><span>PERSONAL PORTFOLIO</span><span>EST. 2026</span></div>
     <div className="aw-art-frame"><div className="aw-art-cross aw-art-cross-one"/><div className="aw-art-cross aw-art-cross-two"/><div className="aw-art-ring aw-art-ring-one"/><div className="aw-art-ring aw-art-ring-two"/><div className="aw-art-monogram">A<span>W</span></div><div className="aw-art-index">A / W</div><div className="aw-art-side">BUILD WITH INTENT · LEARN THROUGH MAKING</div></div>
     <div className="aw-art-bottom"><span>DESIGN · TECHNOLOGY · IDEAS</span><span>01 — 06</span></div>
    </div>
   </div>
   <a href="#selected-work" className="aw-scroll-cue"><span/>Scroll to explore</a>
  </section>
  <div id="selected-work"><Work/></div>
  <section className="aw-about-preview aw-section-pad">
   <div className="aw-section-head"><p className="aw-kicker">01 / The person behind the builds</p><span className="aw-rule"/></div>
   <div className="aw-about-grid"><h2>Curious by nature.<br/><em>Builder by choice.</em></h2><div className="aw-about-copy"><p>I'm a student and independent digital creator who enjoys learning how technology works and turning ideas into useful digital experiences.</p><p>My journey has moved from experimenting with website builders and design tools to building and refining complete web projects, exploring product thinking and AI-assisted workflows.</p><Link href="/about" className="aw-text-link">Discover my story <span>↗</span></Link></div></div>
   <div className="aw-value-strip"><span>CLARITY</span><i/><span>CRAFT</span><i/><span>CURIOSITY</span><i/><span>CONSISTENCY</span></div>
  </section>
  <section className="aw-capabilities aw-section-pad">
   <div className="aw-section-head"><p className="aw-kicker">02 / What I'm learning to do</p><Link href="/capabilities" className="aw-text-link">Full capabilities <span>↗</span></Link></div>
   <div className="aw-capabilities-intro"><h2>A growing toolkit.<br/><em>A practical mindset.</em></h2><p>I focus on combining design, development and problem-solving to make digital work feel useful, clear and considered.</p></div>
   <div className="aw-capability-grid">{capabilities.map(([n,title,desc])=><article className="aw-capability-card" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><span className="aw-card-arrow">↗</span></article>)}</div>
  </section>
  <section className="aw-journey aw-section-pad">
   <div className="aw-section-head"><p className="aw-kicker">03 / Learn · Build · Improve</p><Link href="/journey" className="aw-text-link">Explore my journey <span>↗</span></Link></div>
   <div className="aw-journey-grid"><h2>Progress is<br/><em>built, not announced.</em></h2><div className="aw-journey-list"><article><span>01</span><div><h3>Explore</h3><p>Experimenting with digital tools, website builders and the fundamentals of the web.</p></div></article><article><span>02</span><div><h3>Build</h3><p>Turning ideas into independent websites, prototypes and digital initiatives.</p></div></article><article><span>03</span><div><h3>Refine</h3><p>Testing, improving usability and learning to make each project more thoughtful.</p></div></article></div></div>
  </section>
  <section className="aw-archive aw-section-pad"><div className="aw-archive-panel"><div><p className="aw-kicker">04 / Beyond the featured work</p><h2>There is more<br/><em>in the archive.</em></h2></div><div className="aw-archive-copy"><p>Explore a wider collection of concepts, experiments and independent builds across different industries and digital product ideas.</p><Link href="/projects" className="aw-button aw-button-primary">Explore the project archive <span>↗</span></Link></div><span className="aw-archive-mark" aria-hidden="true">AW.</span></div></section>
  <Contact/><Footer/><AWAssistant/>
 </main>;
}
