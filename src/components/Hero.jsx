"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlurText from "./BlurText";
import AWAssistant from "./AWAssistant";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-label", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out", delay: 0.4 });
      gsap.from(".hero-line",  { y: 90, opacity: 0, stagger: 0.1, duration: 1.1, ease: "power4.out", delay: 0.6 });
      
      // Premium staggered letter effect for the main name
      gsap.from(".hero-letter", { 
        y: 100, 
        opacity: 0, 
        rotateX: -40,
        stagger: 0.06, 
        duration: 1.2, 
        ease: "power4.out", 
        delay: 0.7 
      });

      gsap.from(".hero-sub",   { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", delay: 1.4 });

      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "bottom 60%",
          end:   "bottom 10%",
          scrub: 1.2,
        },
        opacity: 0,
        y: -50,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-center px-4 sm:px-7 md:px-24 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute right-0 top-0 h-full w-full md:w-[70%] bg-[radial-gradient(ellipse_at_70%_45%,rgba(255,107,26,.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/25" />
        <div className="portrait-light-sweep absolute inset-0" />
      </div>
      <div className="relative z-10 max-w-5xl md:max-w-[58%]">
        <p className="hero-label text-[10px] md:text-xs text-[#ff6b1a] tracking-[0.2em] uppercase font-bold mb-6">
          Student · Digital Creator · Developer
        </p>

        <h1
          aria-label="Hi, I'm Abdul Wahab"
          className="relative z-10 mb-7 w-full max-w-full editorial-display uppercase leading-[0.86] tracking-[-0.065em] text-white"
          style={{ fontSize: "clamp(2.8rem, 9vw, 8.8rem)" }}
        >
          <span className="block">{"HI, I'M".split("").map((char, index) => (
            <span key={index} className="hero-letter inline-block">{char === " " ? "\u00A0" : char}</span>
          ))}</span>
          <span className="block text-[#f2eee7]">{"ABDUL WAHAB".split("").map((char, index) => (
            <span key={index} className="hero-letter inline-block">{char === " " ? "\u00A0" : char}</span>
          ))}</span>
        </h1>

        <div className="max-w-lg hero-sub flex flex-col gap-6">
          <BlurText
            text="I'm Abdul Wahab, a student from Pakistan who enjoys turning ideas into thoughtful digital experiences. I build websites, explore creative technology, and learn by making real projects."
            delay={30}
            animateBy="words"
            direction="bottom"
            stepDuration={0.22}
            className="text-base md:text-[17px] text-white/60 font-medium leading-[1.6]"
          />
          <BlurText
            text="My current focus is *web development*, *digital design*, and *AI-assisted automation* — with a strong interest in cinematic interfaces and product thinking."
            delay={22}
            animateBy="words"
            direction="bottom"
            stepDuration={0.2}
            className="text-xs md:text-sm text-white/40 font-light leading-relaxed"
          />
          <BlurText
            text="Selected work includes *CDAO–2027*, *VELORA*, and *Summit Roofing* — a growing collection of independent builds and concepts."
            delay={15}
            animateBy="words"
            direction="bottom"
            stepDuration={0.18}
            className="text-xs md:text-sm text-white/30 font-light leading-relaxed"
          />

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="inline-flex items-center gap-3 rounded-full bg-[#ff6b1a] px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-black transition-colors duration-300 hover:bg-[#f2eee7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff6b1a]">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:border-[#ff6b1a] hover:text-[#ff6b1a]">
              Let's connect <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-[9px] text-white/35 tracking-[0.2em] uppercase font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b1a]" /> Currently learning, building & improving
          </p>
        </div>
      </div>
      <AWAssistant />
    </section>
  );
}
