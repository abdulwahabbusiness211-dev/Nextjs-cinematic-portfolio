"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { n: "01", name: "CDAO–2027", type: "Digital Platform · CASPAM / BZU Multan", desc: "A platform concept connecting real-world problems, mathematical models, software and measurable impact.", image: "/cdao-cover.svg", href: "https://cdao-2027.vercel.app", action: "Explore live platform" },
  { n: "02", name: "VELORA", type: "Luxury Restaurant Website Concept", desc: "An editorial restaurant experience with an obsidian visual identity, rich menu presentation and cinematic interactions.", image: "/velora-cover.svg", href: "https://velora-restaurant-3nin6njd4-abdulwahabbusiness211-3898.vercel.app", action: "View website" },
  { n: "03", name: "Summit Roofing", type: "Service Business Website Concept", desc: "A conversion-focused web concept designed around clear messaging, trust and a premium service-business presentation.", image: "/summit-cover.svg", href: "https://github.com/abdulwahabbusiness211-dev/summit-roofing", action: "View source" },
  { n: "04", name: "Personal Portfolio", type: "Creative Development · Web Experience", desc: "An evolving portfolio exploring cinematic presentation, interaction design and digital storytelling.", image: "/portfolio-cover.svg", href: "https://abdul-wahab-portfolio-xi.vercel.app", action: "View portfolio" },
];

export default function Work() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".work-project").forEach((item) => {
        gsap.fromTo(item, { y: 42, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 88%", once: true }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work-section" className="relative w-full px-5 md:px-20 pt-28 md:pt-40 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">Selected Work · 2026</p>
            <h2 className="font-black tracking-tighter text-white leading-none" style={{fontSize:"clamp(3rem, 8vw, 6.5rem)"}}>Built with intent.</h2>
          </div>
          <Link href="/projects" className="text-[10px] uppercase tracking-[0.25em] text-white/50 hover:text-[#ff6b1a] transition-colors pb-2">Explore project archive ↗</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {PROJECTS.map((project) => (
            <article key={project.n} className="work-project group min-w-0">
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                  <img src={project.image} alt={project.name + " project preview"} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
                  <span className="absolute top-4 left-4 text-[10px] font-mono text-white/70 bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">{project.n}</span>
                  <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.2em] text-white bg-black/60 backdrop-blur px-4 py-2 rounded-full">{project.action} ↗</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 pt-5 pb-6 border-b border-white/10">
                  <div>
                    <p className="text-[9px] text-[#ff6b1a] tracking-[0.28em] uppercase mb-2">{project.type}</p>
                    <h3 className="text-2xl md:text-3xl text-white font-black tracking-tight">{project.name}</h3>
                  </div>
                  <p className="text-sm text-white/45 leading-relaxed max-w-sm md:text-right">{project.desc}</p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
