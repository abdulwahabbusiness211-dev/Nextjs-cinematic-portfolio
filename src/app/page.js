"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import dynamic from "next/dynamic";
import Cursor from "../components/Cursor";
import Navbar from "../components/Navbar";
const VideoScrub = dynamic(() => import("../components/VideoScrub"), { ssr: false });
import Hero from "../components/Hero";
import About from "../components/About";
import Work from "../components/Work";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SeoContent from "../components/SeoContent";

export default function Home() {
  const blurWrapRef = useRef(null);
  const footerRef   = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      lerp: 0.1, // More responsive, less lag
      smoothWheel: true,
      wheelMultiplier: 1, // Normal scroll speed
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      if (blurWrapRef.current && footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top;
        const vh = window.innerHeight;
        // opacity = 1 while footer is below viewport, fades as footer enters
        const opacity = footerTop >= vh ? 1 : Math.max(0, footerTop / vh);
        blurWrapRef.current.style.opacity = opacity;
      }

    });

    const tick = (time) => { lenis.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <main>
      {/* SEO-crawlable structured content (visually hidden) - Forced HMR refresh */}
      <SeoContent />

      {/* grain */}
      <div className="grain-overlay" />

      {/* difference cursor */}
      <Cursor />

      {/* sticky scrubbed video — lives behind everything */}
      <VideoScrub />

      {/* scroll progress indicator */}

      {/* fixed nav */}
      <Navbar />

      {/* bottom blur — fixed to viewport, fades when footer arrives */}
      <div ref={blurWrapRef} className="bottom-blur" />

      {/* scrollable sections */}
      <div className="relative z-10">
        <Hero />

        {/* Direct homepage navigation to every main page */}
        <section aria-label="Explore the portfolio" className="relative z-20 px-6 md:px-20 py-20 md:py-28 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
              <div><p className="text-[#ff6b1a] text-[10px] tracking-[0.45em] uppercase mb-4">Navigate the experience</p><h2 className="text-white text-4xl md:text-6xl font-black tracking-[-0.06em]">Explore <span className="text-white/35">every side.</span></h2></div>
              <p className="text-white/40 text-sm max-w-sm leading-relaxed">Jump straight to any page with one tap. No searching through menus.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              {[{number:"01",label:"About",detail:"Who I am",href:"/about"},{number:"02",label:"Projects",detail:"Selected work",href:"/projects"},{number:"03",label:"Journey",detail:"My progress",href:"/journey"},{number:"04",label:"Capabilities",detail:"What I create",href:"/capabilities"},{number:"05",label:"Contact",detail:"Start a conversation",href:"/contact"}].map((item) => (
                <Link key={item.href} href={item.href} className="sweep-card group min-h-[150px] md:min-h-[190px] border border-white/10 rounded-2xl p-5 md:p-6 flex flex-col justify-between bg-white/[0.025] hover:bg-[#ff6b1a] hover:border-[#ff6b1a] transition-all duration-500">
                  <div className="flex items-center justify-between"><span className="text-[10px] tracking-[0.25em] text-[#ff6b1a] group-hover:text-black/60">{item.number}</span><span className="text-white/35 group-hover:text-black text-xl transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></div>
                  <div><h3 className="text-white group-hover:text-black text-xl md:text-2xl font-bold tracking-tight">{item.label}</h3><p className="text-white/40 group-hover:text-black/65 text-xs mt-2">{item.detail}</p></div>
                </Link>
              ))}
            </div>
            <div className="mt-4"><Link href="/projects" className="inline-flex items-center gap-3 rounded-full border border-[#ff6b1a]/50 px-6 py-4 text-[#ff6b1a] text-xs uppercase tracking-[0.25em] hover:bg-[#ff6b1a] hover:text-black transition-all duration-300">Explore my archive <span aria-hidden="true">↗</span></Link></div>
          </div>
        </section>

        <About />
        <Work />
        <Contact />
        <div ref={footerRef}><Footer /></div>
      </div>
    </main>
  );
}
