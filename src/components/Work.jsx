"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { n: "01", name: "VELORA", type: "Hospitality · Website Concept", desc: "A refined restaurant web experience focused on atmosphere, menu presentation and reservations.", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85", href: "https://velora-restaurant-3nin6njd4-abdulwahabbusiness211-3898.vercel.app", action: "View website" },
  { n: "02", name: "Summit Roofing", type: "Construction · Website Concept", desc: "A premium roofing business website with service information, project imagery and an estimate enquiry flow.", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85", href: "https://summit-roofing.vercel.app", action: "View live website" },
  { n: "03", name: "AUREL Estates", type: "Real Estate · Website Concept", desc: "An editorial property discovery experience with listing exploration and enquiry interactions.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85", href: "https://aurel-estates-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "04", name: "Maison Élan", type: "Fashion · Website Concept", desc: "A fashion storefront concept with editorial styling and product-led presentation.", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85", href: "https://maison-elan-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "05", name: "NOVA AI", type: "Technology · SaaS Concept", desc: "A SaaS-style AI product concept exploring feature storytelling and a conversion-focused structure.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85", href: "https://nova-ai-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "06", name: "SOLÉA Resorts", type: "Hospitality · Website Concept", desc: "A luxury hospitality concept designed around destination imagery and stay discovery.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=85", href: "https://solea-resorts-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "07", name: "VITALIS", type: "Healthcare · Website Concept", desc: "A healthcare website concept emphasizing clarity, accessible information and trust.", image: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1400&q=85", href: "https://vitalis-healthcare.vercel.app", action: "Explore project" },
  { n: "08", name: "APEX Automotive", type: "Automotive · Website Concept", desc: "A premium vehicle showcase concept with product-focused visual storytelling.", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85", href: "https://apex-automotive-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "09", name: "FRAME Studio", type: "Creative · Agency Website Concept", desc: "A creative agency website concept focused on visual identity and service presentation.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85", href: "https://frame-studio-abdulwahabbusiness211-3898.vercel.app", action: "Explore project" },
  { n: "10", name: "CDAO–2027", type: "Education · Own Initiative", desc: "A digital artifact olympiad initiative connecting real problems, mathematical models, software and measurable impact for CASPAM / BZU Multan.", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85", href: "https://cdao-2027.vercel.app", action: "Explore live platform" },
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
    <section ref={ref} id="work-section" className="relative w-full px-5 sm:px-7 md:px-20 pt-28 md:pt-40 pb-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-[10px] text-[#ff6b1a] tracking-[0.5em] uppercase mb-4 font-medium">Selected Work · 2026</p>
            <h2 className="font-black tracking-tighter text-white leading-none" style={{fontSize:"clamp(3rem, 8vw, 6.5rem)"}}>A wider world of work.</h2>
            <p className="mt-4 text-sm text-white/40">10 projects across 9 industries — explore what each one is about.</p>
          </div>
          <Link href="/projects" className="text-[10px] uppercase tracking-[0.25em] text-white/50 hover:text-[#ff6b1a] transition-colors pb-2">Explore project archive ↗</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {PROJECTS.map((project) => (
            <article key={project.n} className="work-project sweep-card group min-w-0">
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
                  <img src={project.image} alt={project.name + " — real-world visual representing the project industry"} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
                  <span className="absolute top-4 left-4 text-[10px] font-mono text-white/80 bg-black/55 backdrop-blur px-3 py-1.5 rounded-full">{project.n} / 10</span>
                  <span className="absolute bottom-4 right-4 text-[9px] uppercase tracking-[0.2em] text-white bg-black/65 backdrop-blur px-4 py-2 rounded-full">{project.action} ↗</span>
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
        <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-white/25">Images are real-world visual references for each project category; project links open the actual websites.</p>
      </div>
    </section>
  );
}
