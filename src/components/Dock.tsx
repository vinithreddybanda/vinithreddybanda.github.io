import { useState } from "react";
import { GlassButton } from "./liquid-glass/glass-button";
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from "./liquid-glass/glass-menu";
import { GlassTabs } from "./liquid-glass/glass-tabs";

function HomeMark() {
  return <svg className="liquid-dock-symbol" viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10.8 8.5-7 8.5 7v9.1a1.1 1.1 0 0 1-1.1 1.1h-5.1v-6.2H9.7V21H4.6a1.1 1.1 0 0 1-1.1-1.1z" /></svg>;
}
function MenuMark() {
  return <svg className="liquid-dock-symbol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.35" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1.35" fill="currentColor" stroke="none" /></svg>;
}
function ThemeMark() {
  return <>
    <svg className="liquid-dock-symbol dock-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.8 15.1A8.2 8.2 0 0 1 8.9 4.2 8.7 8.7 0 1 0 19.8 15.1Z" /></svg>
    <svg className="liquid-dock-symbol dock-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1" /><path d="M12 1.8v2.4M12 19.8v2.4M1.8 12h2.4M19.8 12h2.4M4.8 4.8l1.7 1.7m11 11 1.7 1.7m0-14.4-1.7 1.7m-11 11-1.7 1.7" /></svg>
  </>;
}
const goTo = (selector: string) => document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function Dock() {
  const [value, setValue] = useState<"home">("home");
  return <nav className="liquid-dock" aria-label="Quick controls">
    <div className="liquid-dock-primary">
      <GlassTabs
        aria-label="Page"
        value={value}
        onValueChange={(next) => { setValue(next); goTo("#top"); }}
        options={[{ value: "home", label: "Home", icon: <HomeMark /> }]}
        size="lg"
        className="liquid-dock-tabs"
        highlightClassName="liquid-dock-tab-highlight"
      />
      <GlassMenu>
        <GlassMenuTrigger aria-label="Open menu" className="liquid-dock-menu-trigger w-10 px-0"><MenuMark /></GlassMenuTrigger>
        <GlassMenuContent align="center" side="top" sideOffset={12} className="liquid-dock-menu">
          <GlassMenuItem onSelect={() => goTo("#top")}>Home</GlassMenuItem>
          <GlassMenuItem onSelect={() => goTo("#projects")}>Projects</GlassMenuItem>
          <GlassMenuItem onSelect={() => goTo("#experience")}>Experience</GlassMenuItem>
          <GlassMenuItem onSelect={() => goTo("#education")}>Education</GlassMenuItem>
          <GlassMenuItem onSelect={() => goTo("#listening")}>Listening</GlassMenuItem>
          <GlassMenuSeparator />
          <GlassMenuItem onSelect={() => goTo("#contact")}>Contact</GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
    <GlassButton id="theme-toggle" aria-label="Switch appearance" title="Switch appearance" material="clear" size="lg" icon={<ThemeMark />} iconPosition="start" className="liquid-dock-appearance w-10 px-0" />
  </nav>;
}
