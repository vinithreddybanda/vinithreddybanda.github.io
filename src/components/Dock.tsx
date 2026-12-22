import { useState } from "react";
import { GlassTabs } from "./liquid-glass/glass-tabs";

const goTo = (selector: string) => document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });

function ThemeMark() {
  return <>
    <svg className="liquid-dock-symbol dock-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.8 15.1A8.2 8.2 0 0 1 8.9 4.2 8.7 8.7 0 1 0 19.8 15.1Z" /></svg>
    <svg className="liquid-dock-symbol dock-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1" /><path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7m11 11 1.7 1.7m0-14.4-1.7 1.7m-11 11-1.7 1.7" /></svg>
  </>;
}

export default function Dock() {
  const [value, setValue] = useState<"home" | "projects">("home");
  return <nav className="liquid-dock" aria-label="Page navigation">
    <GlassTabs
      aria-label="Page"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        goTo(next === "home" ? "#top" : "#projects");
      }}
      options={[
        { value: "home", label: "Home" },
        { value: "projects", label: "Projects" },
      ]}
      className="liquid-dock-tabs"
      highlightClassName="liquid-dock-tab-highlight"
    />
    <button id="theme-toggle" type="button" className="liquid-dock-appearance" aria-label="Switch appearance" title="Switch appearance">
      <ThemeMark />
    </button>
  </nav>;
}
