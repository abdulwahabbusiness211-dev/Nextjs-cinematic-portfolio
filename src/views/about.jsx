"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECTION, HEADING, BIO, TECH, CREATIVE, EXPERIENCE } from "@/app/about/content";

const InteractiveSculpture = dynamic(() => import("@/components/InteractiveSculpture"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

const chapters = [
  { number: "01", eyebrow: "The starting point", title: "Curiosity came first.", copy: BIO[0] },
  { number: "02", eyebrow: "Learning by making", title: "Experiment. Build. Refine.", copy: BIO[1] },
  { number: "03", eyebrow: "Work in progress", title: "Ideas becoming experiences.", copy: BIO[2] },
  { number: "04", eyebrow: "The principle", title: "Make every detail matter.", copy: BIO[3] },
];

function parsed(text) {
  return text.split(/\*([^*]+)\*/g).map((part, index) => index % 2
    ? <em key={index} className="font-serif text-white not-italic">{part}</em>
    : part
  );
}

export default function AboutPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".about-intro-copy > *", { y: 42, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power4.out", delay: 0.2 });
      gsap.from(".about-3d-stage", { scale: 0.72, rotate: -10, opacity: 0, duration: 1.7, ease: "power4.out", delay: 0.25 });
      gsap.utils.toArray(".about-chapter").forEach((item, index) => {
        gsap.fromTo(item, { y: 70, opacity: 0, rotateX: 5 }, {
          y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 82%", once: true },
          delay: index * 0.04,
        });
      });
      gsap.from(".about-skill", {
        y: 22, opacity: 0, stagger: 0.035, duration: 0.55, ease: "power3.out",
        scrollTrigger: { trigger: ".about-skills", start: "top 82%", once: true },
      });
      gsap.from(".about-experience-item", {
        x: -28, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ".about-experience", start: "top 82%", once: true },
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="relative w-full overflow-hidden bg-[#080808] text-white">
      <section className="relative min-h-[88svh] flex items-center px-5 sm:px-8 md:px-16 lg:px-24 pt-28 pb-20">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute right-[-12%] top-[-5%] h-[90%] w-[70%] bg-[radial-gradient(ellipse_at_55%_45%,rgba(255,107,26,.16),transparent_62%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/20" />
        </div>
        <div className="about-3d-stage absolute right-[2%] top-[10%] h-[78%] w-[54%] max-w-[760px] opacity-90 max-md:right-[-30%] max-md:top-[12%] max-md:h-[58%] max-md:w-[110%] max-md:opacity-40">
          <InteractiveSculpture label="Move to interact · Explore the details" />
        </div>
        <div className="about-intro-copy relative z-10 mx-auto w-full max-w-[1320px]">
          <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-6 font-medium">{SECTION.label} · THE STORY SO FAR</p>
          <h1 className="font-black tracking-[-0.075em] leading-[0.84] uppercase max-w-4xl" style={{ fontSize: "clamp(3.2rem, 9vw, 8.5rem)" }}>
            <span className="block">{HEADING.line1}</span>
            <span className="block">{HEADING.line2}</span>
            <span className="block ghost">{HEADING.line3}</span>
          </h1>
          <p className="mt-8 max-w-xl text-sm md:text-base leading-[1.8] text-white/55">{parsed(BIO[0])}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-[#ff6b1a] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#f2eee7]">Let's connect <span>↗</span></Link>
            <a href="mailto:abdulwahabbusiness211@gmail.com?subject=Abdul%20Wahab%20-%20Profile%20Request" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:border-[#ff6b1a] hover:text-[#ff6b1a]">Email me <span>↗</span></a>
          </div>
          <p className="mt-12 text-[9px] uppercase tracking-[0.3em] text-white/30">Scroll to explore the journey <span className="ml-2 text-[#ff6b1a]">↓</span></p>
        </div>
      </section>

      <section className="relative px-5 sm:px-8 md:px-16 lg:px-24 py-24 md:py-36">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14 md:mb-20 max-w-2xl">
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.45em] uppercase mb-4">A work in progress</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-[-0.065em] leading-[.95]">Not a straight line.<br/><span className="ghost">A series of experiments.</span></h2>
          </div>
          <div className="relative">
            <div className="absolute left-[17px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#ff6b1a]/80 via-white/15 to-transparent" />
            <div className="space-y-6 md:space-y-10">
              {chapters.map((chapter, index) => (
                <article key={chapter.number} className={"about-chapter relative grid grid-cols-[36px_1fr] md:grid-cols-2 gap-5 md:gap-14 items-start " + (index % 2 ? "md:[&>div:first-of-type]:col-start-2 md:[&>div:first-of-type]:row-start-1" : "")}>
                  <span className="relative z-10 mt-7 ml-[10px] h-3.5 w-3.5 rounded-full border-2 border-[#ff6b1a] bg-[#080808] shadow-[0_0_22px_#ff6b1a70] md:absolute md:left-1/2 md:ml-[-7px]" />
                  <div className={"group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-9 transition-all duration-500 hover:-translate-y-1 hover:border-[#ff6b1a]/45 hover:bg-[#ff6b1a]/[0.045] [transform-style:preserve-3d] " + (index % 2 ? "md:col-start-1 md:row-start-1 md:text-right" : "md:col-start-2")}>
                    <div className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_85%_15%,rgba(255,107,26,.12),transparent_45%)]" />
                    <div className="relative">
                      <p className="text-[9px] uppercase tracking-[0.32em] text-[#ff6b1a]">{chapter.number} / {chapter.eyebrow}</p>
                      <h3 className="mt-4 text-2xl md:text-4xl font-black tracking-[-0.055em]">{chapter.title}</h3>
                      <p className="mt-4 text-sm leading-[1.85] text-white/50">{parsed(chapter.copy)}</p>
                    </div>
                  </div>
                  {index % 2 === 0 ? <div className="hidden md:block" /> : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="about-skills relative px-5 sm:px-8 md:px-16 lg:px-24 py-24 md:py-32 border-t border-white/10">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-14">
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.45em] uppercase mb-4">Tools & current focus</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-[-0.065em]">Building blocks.<br/><span className="ghost">Still evolving.</span></h2>
          </div>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <p className="mb-5 text-[10px] tracking-[0.4em] uppercase text-white/45">Tech I work with</p>
              <div className="flex flex-wrap gap-2.5">
                {TECH.map((skill) => <span key={skill.name} className="about-skill inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-[10px] uppercase tracking-[0.13em] text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 hover:text-white"><skill.icon className="h-3.5 w-3.5 text-[#ff6b1a]"/>{skill.name}</span>)}
              </div>
              <p className="mb-5 mt-10 text-[10px] tracking-[0.4em] uppercase text-white/45">Creative tools</p>
              <div className="flex flex-wrap gap-2.5">
                {CREATIVE.map((skill) => <span key={skill.name} className="about-skill inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2.5 text-[10px] uppercase tracking-[0.13em] text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff6b1a]/60 hover:bg-[#ff6b1a]/10 hover:text-white"><skill.icon className="h-3.5 w-3.5 text-[#ff6b1a]"/>{skill.name}</span>)}
              </div>
            </div>
            <div className="about-experience border-l border-[#ff6b1a]/35 pl-7 md:pl-10">
              <p className="mb-7 text-[10px] tracking-[0.4em] uppercase text-white/45">Current experience</p>
              <div className="space-y-8">
                {EXPERIENCE.map((item, index) => <div key={item.role} className="about-experience-item relative"><span className="absolute -left-[32px] top-1.5 h-2 w-2 rounded-full bg-[#ff6b1a] shadow-[0_0_15px_#ff6b1a80]"/><p className="text-lg font-semibold text-white/85">{item.role}</p><p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/35">{item.period}</p></div>)}
              </div>
            </div>
          </div>
          <div className="mt-20 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="text-sm text-white/40">Curious about what I'm building next?</p>
            <Link href="/projects" className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#ff6b1a] transition-colors hover:text-white">Explore selected work ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
