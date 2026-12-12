"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const JOURNEY = [
  { year: "01 / THE START", title: "Curiosity became a habit.", text: "Started exploring design tools, website builders and the logic behind digital products. The focus was simple: learn by making, not just watching." },
  { year: "02 / BUILDING", title: "From experiments to real builds.", text: "Moved into HTML, CSS, JavaScript and modern frontend tools, building and refining independent website concepts across different industries." },
  { year: "03 / PRODUCT THINKING", title: "CDAO–2027 takes shape.", text: "Developed the CASPAM Digital Artifact Olympiad concept around real problems, real customers, mathematical models, software and measurable impact." },
  { year: "04 / WHAT'S NEXT", title: "Build. Test. Improve.", text: "Continuing to develop stronger frontend skills, product thinking and AI-assisted workflows while turning new ideas into working digital experiences." },
];

const CAPABILITIES = [
  { n: "01", title: "Web experiences", tags: ["HTML", "CSS", "JavaScript", "React", "Next.js"], text: "Responsive websites, multi-page structures, component-based interfaces and polished user journeys." },
  { n: "02", title: "Interface & visual design", tags: ["Figma", "Canva", "Layout", "Typography"], text: "Visual direction, page composition, design systems and clear content hierarchy." },
  { n: "03", title: "AI & automation exploration", tags: ["Python", "AI workflows", "n8n"], text: "Learning to connect tools and automate repeatable steps with practical, human-reviewed workflows." },
  { n: "04", title: "Shipping & iteration", tags: ["GitHub", "Vercel", "Testing", "Responsive QA"], text: "Version-controlled projects, deployments, testing and continuous improvement." },
];

export default function StudioPage({ mode = "journey" }) {
  const ref = useRef(null);
  const isJourney = mode === "journey";
  const cards = isJourney ? JOURNEY : CAPABILITIES;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".studio-kicker", { y: 22, opacity: 0, duration: 0.7, ease: "power3.out" });
      gsap.from(".studio-title-line", { y: 75, opacity: 0, stagger: 0.12, duration: 1, ease: "power4.out" });
      gsap.from(".studio-card", { y: 55, opacity: 0, rotateX: 5, stagger: 0.13, duration: 0.85, ease: "power3.out", delay: 0.25 });
    }, ref);
    return () => ctx.revert();
  }, [mode]);

  return (
    <main ref={ref} className="studio-page min-h-screen bg-[#080808] px-5 sm:px-8 md:px-20 pt-36 pb-28">
      <div className="max-w-7xl mx-auto">
        <p className="studio-kicker text-[10px] uppercase tracking-[0.48em] text-[#ff6b1a] mb-7">
          {isJourney ? "The process · 2026" : "What I'm learning · Building blocks"}
        </p>
        <h1 className="font-black uppercase tracking-[-0.07em] leading-[0.88] mb-8 text-white" style={{fontSize:"clamp(3.4rem, 10vw, 8.5rem)"}}>
          <span className="studio-title-line block">{isJourney ? "Curiosity into" : "A growing set"}</span>
          <span className="studio-title-line block ghost">{isJourney ? "creation." : "of skills."}</span>
        </h1>
        <p className="studio-kicker max-w-2xl text-sm md:text-base text-white/45 leading-relaxed mb-16">
          {isJourney
            ? "A transparent look at how I learn, what I've built and the direction I'm working towards. No inflated job titles — just a builder's journey in progress."
            : "These are developing capabilities, not claims of mastery. I focus on practical learning and applying each tool inside real projects."}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {cards.map((card, index) => (
            <article key={card.n || card.year} className="studio-card sweep-card group relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101010] p-7 md:p-10 min-h-[260px] transition-colors duration-500 hover:border-[#ff6b1a]/45">
              <div className="flex items-center justify-between mb-12">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#ff6b1a]">{card.year || card.n}</span>
                <span className="text-white/20 text-2xl font-light group-hover:text-[#ff6b1a] transition-colors">↗</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-4">{card.title}</h2>
              <p className="text-sm leading-relaxed text-white/45 max-w-xl">{card.text}</p>
              {card.tags && (
                <div className="flex flex-wrap gap-2 mt-7">
                  {card.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-white/55">{tag}</span>)}
                </div>
              )}
              <div className="absolute -right-14 -bottom-24 w-56 h-56 rounded-full border border-[#ff6b1a]/10 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-4">
          <Link href="/projects" className="sweep-card inline-flex items-center justify-between gap-12 rounded-full bg-[#ff6b1a] text-black px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors">Explore selected work <span>↗</span></Link>
          <Link href="/contact" className="sweep-card inline-flex items-center justify-between gap-12 rounded-full border border-white/15 text-white px-7 py-4 text-[10px] font-bold uppercase tracking-[0.2em] hover:border-[#ff6b1a] hover:text-[#ff6b1a] transition-colors">Get in touch <span>↗</span></Link>
        </div>
      </div>
    </main>
  );
}
