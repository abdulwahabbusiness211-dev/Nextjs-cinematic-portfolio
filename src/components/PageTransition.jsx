"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const panels = useRef([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const nodes = panels.current.filter(Boolean);
    const ctx = gsap.context(() => {
      gsap.fromTo(nodes,
        { xPercent: 110, rotate: 0.8 },
        {
          xPercent: -115,
          rotate: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power4.inOut",
          overwrite: true,
        }
      );
    });
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div className="route-sweep" aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          ref={(node) => { panels.current[item] = node; }}
          className={`route-sweep-panel route-sweep-panel-${item + 1}`}
        >
          <span>AW<span className="text-[#ff6b1a]">.</span></span>
        </div>
      ))}
    </div>
  );
}
