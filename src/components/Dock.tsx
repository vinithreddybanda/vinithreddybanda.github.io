import { useEffect, useState } from "react";

const sections = [
  { label: "Activity", href: "#activity" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Listening", href: "#listening" },
  { label: "Contact", href: "#contact" },
];

function HomeIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10.5 8.5-7 8.5 7v9a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z" /></svg>;
}

function MenuIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
}

function ThemeIcon({ light }: { light: boolean }) {
  return light
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" /></svg>;
}

export default function Dock() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isLight = saved === "light";
    setLight(isLight);
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    localStorage.setItem("theme", next ? "light" : "dark");
  };

  return (
    <>
      {menuOpen && (
        <>
          <button className="site-dock-dismiss" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <nav id="site-dock-menu" className="site-dock-menu" aria-label="Page sections">
            {sections.map((section) => (
              <a key={section.href} href={section.href} onClick={() => setMenuOpen(false)}>
                {section.label}<span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </>
      )}
      <nav className="site-dock" aria-label="Page controls">
        <a className="site-dock-action" href="#top" onClick={() => setMenuOpen(false)}>
          <HomeIcon /><span>Home</span>
        </a>
        <button className="site-dock-action" type="button" aria-expanded={menuOpen} aria-controls="site-dock-menu" onClick={() => setMenuOpen((open) => !open)}>
          <MenuIcon /><span>Menu</span>
        </button>
        <span className="site-dock-divider" aria-hidden="true" />
        <button className="site-dock-theme" type="button" onClick={toggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title={light ? "Dark appearance" : "Light appearance"}>
          <ThemeIcon light={light} />
        </button>
      </nav>
    </>
  );
}
