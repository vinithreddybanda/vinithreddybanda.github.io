import { useEffect, useState } from "react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from "./liquid-glass";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuTrigger,
} from "./liquid-glass/glass-menu";

const sections = [
  { label: "Activity", href: "#activity" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Listening", href: "#listening" },
  { label: "Contact", href: "#contact" },
];

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3.5 10.5 8.5-7 8.5 7v9a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function ThemeIcon({ light }: { light: boolean }) {
  return light ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.5 8.5 0 1 0 20.2 15.3Z" />
    </svg>
  );
}

export default function Dock() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const isLight = localStorage.getItem("theme") === "light";
    setLight(isLight);
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
    localStorage.setItem("theme", next ? "light" : "dark");
  };

  return (
    <nav className="site-dock" aria-label="Page controls">
      <GlassButtonGroup aria-label="Page controls" size="md">
        <GlassButtonGroup>
          <GlassButtonGroupItem asChild>
            <a href="#top" aria-label="Home">
              <HomeIcon />
              <span>Home</span>
            </a>
          </GlassButtonGroupItem>
        </GlassButtonGroup>

        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="Menu">
                <MenuIcon />
                <span>Menu</span>
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent side="top" align="end">
            {sections.map((section) => (
              <GlassMenuItem
                key={section.href}
                onSelect={() => {
                  window.location.hash = section.href;
                }}
              >
                {section.label}
              </GlassMenuItem>
            ))}
          </GlassMenuContent>
        </GlassMenu>

        <GlassButtonGroup>
          <GlassButtonGroupItem
            aria-label={light ? "Switch to dark appearance" : "Switch to light appearance"}
            onClick={toggleTheme}
          >
            <ThemeIcon light={light} />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </GlassButtonGroup>
    </nav>
  );
}
