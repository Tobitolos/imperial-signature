"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("is-theme", theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = localStorage.getItem("is-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.setAttribute("data-theme", stored);
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        setTheme(next);
        applyTheme(next);
      }}
      className="border border-[var(--line)] px-2.5 py-1.5 text-[10px] tracking-[0.18em] text-gold uppercase transition hover:border-gold hover:bg-gold hover:text-[#070707]"
      aria-label={theme === "dark" ? "Switch to white theme" : "Switch to black theme"}
    >
      {theme === "dark" ? "White" : "Black"}
    </button>
  );
}
