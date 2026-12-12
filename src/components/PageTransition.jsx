"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition() {
  const pathname = usePathname();
  const first = useRef(true);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setActive(true);
    const finish = window.setTimeout(() => setActive(false), 1050);
    return () => window.clearTimeout(finish);
  }, [pathname]);

  return (
    <div className={`route-sweep${active ? " is-active" : ""}`} aria-hidden="true">
      {[0, 1, 2].map((item) => (
        <div key={item} className={`route-sweep-panel route-sweep-panel-${item + 1}`}>
          <span>AW<span className="text-[#ff6b1a]">.</span></span>
        </div>
      ))}
    </div>
  );
}
