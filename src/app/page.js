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

const PREVIEWS = [
  { number:"01", title:"About", kicker:"THE PERSON BEHIND THE BUILDS", copy:"A student from Pakistan, learning by turning ideas into real digital experiences. Explore the story, interests and approach behind my work.", href:"/about", action:"Discover my story" },
  { number:"02", title:"Projects", kicker:"SELECTED DIGITAL WORK", copy:"From CDAO–2027 to VELORA and Summit Roofing, explore the websites, concepts and independent initiatives I have been building.", href:"/projects", action:"Explore all projects" },
  { number:"03", title:"Journey", kicker:"LEARN · BUILD · IMPROVE", copy:"Follow my progress from early experiments with digital tools to building complete websites and exploring product thinking.", href:"/journey", action:"View my journey" },
  { number:"04", title:"Capabilities", kicker:"WHAT I AM LEARNING TO DO", copy:"A growing toolkit across web development, interface design, responsive experiences and AI-assisted automation.", href:"/capabilities", action:"Explore capabilities" },
  { number:"05", title:"Archive", kicker:"BEYOND THE FEATURED WORK", copy:"A wider collection of experiments, prototypes and concepts. Browse the work that does not fit into the featured selection.", href:"/projects", action:"Open the archive" },
  { number:"06", title:"Contact", kicker:"START A CONVERSATION", copy:"Have a thoughtful idea, a project question or a collaboration in mind? Find the best way to reach me.", href:"/contact", action:"Get in touch" },
];

export default function Home() {
  const blurWrapRef = useRef(null);
  const footerRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 });
    lenis.on("scroll", () => {
      ScrollTrigger.update();
      if (blurWrapRef.current && footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top;
        const vh = window.innerHeight;
        blurWrapRef.current.style.opacity = footerTop >= vh ? 1 : Math.max(0, footerTop / vh);
      }
    });
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { lenis.destroy(); gsap.ticker.remove(tick); };
  }, []);

  return (
    <main>
      <SeoContent />
      <div className="grain-overlay" />
      <Cursor />
      <VideoScrub />
      <Navbar />
      <div ref={blurWrapRef} className="bottom-blur" />
      <div className="relative z-10">
        <Hero />
        <section aria-label="Explore portfolio pages" className="home-explore relative z-20">
          <div className="home-explore-head">
            <div>
              <p className="home-kicker">A guided tour · 06 destinations</p>
              <h2>Explore the <em>whole story.</em></h2>
            </div>
            <p className="home-explore-intro">A little preview of every part of my work. Choose a section to open its own dedicated page for the full story.</p>
          </div>
          <div className="home-preview-grid">
            {PREVIEWS.map((item) => (
              <article className="home-preview-card sweep-card" key={item.href + item.number}>
                <div className="home-preview-top"><span>{item.number} / 06</span><span aria-hidden="true">↗</span></div>
                <p className="home-preview-kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p className="home-preview-copy">{item.copy}</p>
                <Link href={item.href} className="home-preview-link">{item.action}<span aria-hidden="true">↗</span></Link>
              </article>
            ))}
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
