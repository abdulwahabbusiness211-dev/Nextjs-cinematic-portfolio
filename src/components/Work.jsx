"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    n: "01",
    id: "cdao-2027",
    name: "CDAO–2027",
    type: "Digital Innovation · Own Initiative",
    desc: "A platform concept for turning real-world challenges into validated digital artifacts through research, mathematical thinking and software.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=88",
    href: "https://cdao-2027.vercel.app",
    action: "Explore platform",
    tag: "Flagship initiative",
  },
  {
    n: "02",
    id: "velora",
    name: "VELORA",
    type: "Hospitality · Website Build",
    desc: "An immersive restaurant experience combining editorial food imagery, refined typography and a considered digital journey.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=88",
    href: "https://velora-restaurant-3nin6njd4-abdulwahabbusiness211-3898.vercel.app",
    action: "View website",
    tag: "Live website",
  },
  {
    n: "03",
    id: "summit-roofing",
    name: "Summit Roofing",
    type: "Construction · Website Concept",
    desc: "A service-led business website concept built around clear project presentation, strong trade imagery and a straightforward enquiry path.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=88",
    href: "https://summit-roofing.vercel.app",
    action: "View project",
    tag: "Selected concept",
  },
];

export default function Work() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".work-project").forEach((item, index) => {
        gsap.fromTo(item, { y: 48, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, delay: index * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 88%", once: true }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="work-section" className="relative w-full px-5 sm:px-7 md:px-20 pt-28 md:pt-40 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-12 md:mb-16">
          <div className="max-w-3xl">
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">Selected Work · 2026</p>
            <h2 className="font-black tracking-tighter text-white leading-[0.94]" style={{fontSize:"clamp(3rem, 7.5vw, 6.4rem)"}}>A few things<br className="hidden sm:block" /> made with intent.</h2>
            <p className="mt-5 text-sm md:text-base text-white/45 max-w-xl leading-relaxed">Three selected projects. Each one represents a different side of building digital experiences — from an independent initiative to real-world business websites.</p>
          </div>
          <Link href="/projects" className="group inline-flex items-center justify-center gap-4 self-start lg:self-auto px-6 py-4 rounded-full border border-[#ff6b1a]/50 bg-[#ff6b1a] text-black text-[10px] font-black uppercase tracking-[0.22em] hover:bg-white hover:border-white transition-all duration-300">
            Explore my archive
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
          {PROJECTS.map((project) => (
            <article key={project.n} className="work-project sweep-card group min-w-0">
              <Link href={`/project/${project.id}`} className="block" aria-label={`Read the ${project.name} case study`}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                  <img src={project.image} alt={project.name + " — visual reference for the project"} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-black/10" />
                  <span className="absolute top-4 left-4 text-[10px] font-mono text-white/85 bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">{project.n} / 03</span>
                  <span className="absolute top-4 right-4 text-[8px] uppercase tracking-[0.18em] text-white/80 bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">{project.tag}</span>
                  <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.18em] text-white bg-black/65 backdrop-blur px-4 py-2 rounded-full">View case study ↗</span>
                </div>
                <div className="pt-5 pb-6 border-b border-white/10">
                  <p className="text-[9px] text-[#ff6b1a] tracking-[0.25em] uppercase mb-2">{project.type}</p>
                  <h3 className="text-2xl md:text-[1.7rem] text-white font-black tracking-tight">{project.name}</h3>
                  <p className="mt-3 text-sm text-white/45 leading-relaxed">{project.desc}</p>
                </div>
              </Link>
              <div className="pt-3 flex justify-end"><a href={project.href} target="_blank" rel="noopener noreferrer" className="text-[9px] uppercase tracking-[0.18em] text-white/35 hover:text-[#ff6b1a] transition-colors">Open live project ↗</a></div>
            </article>
          ))}
        </div>
        <div className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-[9px] uppercase tracking-[0.18em] text-white/25">A curated selection · More work lives in the archive</p>
          <Link href="/projects" className="text-[10px] uppercase tracking-[0.22em] text-white/55 hover:text-[#ff6b1a] transition-colors">Browse all projects <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  );
}
