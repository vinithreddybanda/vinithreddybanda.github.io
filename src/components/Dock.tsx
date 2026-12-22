import { useState } from "react";
import { GlassLens } from "./liquid-glass/glass-lens";

type DockTab = "home" | "theme" | "menu";

function HomeMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m3.5 10.8 8.5-7 8.5 7v9.1a1.1 1.1 0 0 1-1.1 1.1h-5.1v-6.2H9.7V21H4.6a1.1 1.1 0 0 1-1.1-1.1z" />
    </svg>
  );
}

function ThemeMark() {
  return (
    <>
      <svg className="dock-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.8 15.1A8.2 8.2 0 0 1 8.9 4.2 8.7 8.7 0 1 0 19.8 15.1Z" />
      </svg>
      <svg className="dock-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.1" />
        <path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7m11 11 1.7 1.7m0-14.4-1.7 1.7m-11 11-1.7 1.7" />
      </svg>
    </>
  );
}

function MenuMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export default function Dock() {
  const [value, setValue] = useState<DockTab>("home");

  return (
    <nav className="liquid-dock" data-glass-host role="tablist" aria-label="Quick controls">
      <GlassLens value={value} orientation="horizontal" />
      <a
        className="liquid-dock-tab"
        href="#top"
        role="tab"
        aria-selected={value === "home"}
        onClick={() => setValue("home")}
        aria-label="Back to home"
      >
        {value === "home" && <span data-glass-highlight className="liquid-dock-highlight" aria-hidden="true" />}
        <HomeMark />
        <span>Home</span>
      </a>
      <button
        className="liquid-dock-tab"
        id="theme-toggle"
        type="button"
        role="tab"
        aria-selected={value === "theme"}
        onClick={() => setValue("theme")}
        aria-label="Switch color theme"
      >
        {value === "theme" && <span data-glass-highlight className="liquid-dock-highlight" aria-hidden="true" />}
        <ThemeMark />
        <span>Appearance</span>
      </button>
      <button
        className="liquid-dock-tab"
        id="menu-toggle"
        type="button"
        role="tab"
        aria-selected={value === "menu"}
        aria-expanded="false"
        onClick={() => setValue("menu")}
        aria-label="Open navigation"
      >
        {value === "menu" && <span data-glass-highlight className="liquid-dock-highlight" aria-hidden="true" />}
        <MenuMark />
        <span>Menu</span>
      </button>
    </nav>
  );
}
