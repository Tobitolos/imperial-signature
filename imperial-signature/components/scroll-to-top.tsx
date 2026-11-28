"use client";

import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const top = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, top / max));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const show = progress > 0.04;

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      {show ? (
        <button
          type="button"
          className="scroll-top"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 14l6-6 6 6" />
          </svg>
        </button>
      ) : null}
    </>
  );
}
