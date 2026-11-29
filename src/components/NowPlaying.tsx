import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import VanillaTilt from "vanilla-tilt";

type Track = {
  id?: string;
  title: string;
  artist: string;
  album?: string;
  artwork?: string;
  duration?: number;
  durationMs?: number;
  url?: string;
};

type ListeningStatus = {
  isPlaying: boolean;
  track: Track | null;
  status?: "playing" | "last_played";
};

const STATUS_URL = "https://vinith-music-status.vinithreddy08-123.workers.dev/status";

function trackKey(track: Track) {
  return track.id || `${track.title}::${track.artist}`;
}

export default function NowPlaying() {
  const [status, setStatus] = useState<ListeningStatus | null>(null);
  const [history, setHistory] = useState<Track[]>([]);
  const [selected, setSelected] = useState<Track | null>(null);
  const [motionSupported, setMotionSupported] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const walletRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    const refresh = async () => {
      try {
        const response = await fetch(STATUS_URL, { cache: "no-store" });
        if (!response.ok) return;

        const next = (await response.json()) as ListeningStatus;
        if (!mounted) return;

        setStatus((previous) =>
          next.track
            ? next
            : previous?.track
              ? { ...next, track: previous.track, isPlaying: false, status: "last_played" }
              : next
        );

        if (next.track) {
          setHistory((previous) => {
            const key = trackKey(next.track!);
            return [next.track!, ...previous.filter((item) => trackKey(item) !== key)].slice(0, 4);
          });
        }
      } catch {
        // Keep the last successful status while the Worker is temporarily unavailable.
      }
    };

    void refresh();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, 2000);
    const handleFocus = () => void refresh();
    const handleVisibility = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mounted = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    setMotionSupported("DeviceOrientationEvent" in window);
  }, []);

  const toggleMotion = async () => {
    if (motionEnabled) {
      setMotionEnabled(false);
      return;
    }
    if (!("DeviceOrientationEvent" in window)) return;
    try {
      const OrientationEvent = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
        requestPermission?: () => Promise<string>;
      };
      const permission = typeof OrientationEvent.requestPermission === "function"
        ? await OrientationEvent.requestPermission()
        : "granted";
      setMotionEnabled(permission === "granted");
    } catch {
      setMotionEnabled(false);
    }
  };

  useEffect(() => {
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    const body = document.body;
    const root = document.documentElement;
    const previousOverflow = body.style.overflow;
    const previousOverscroll = body.style.overscrollBehavior;
    const previousPaddingRight = body.style.paddingRight;
    const previousRootOverflow = root.style.overflow;
    const previousRootOverscroll = root.style.overscrollBehavior;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      body.style.overflow = previousOverflow;
      body.style.overscrollBehavior = previousOverscroll;
      body.style.paddingRight = previousPaddingRight;
      root.style.overflow = previousRootOverflow;
      root.style.overscrollBehavior = previousRootOverscroll;
    };
  }, [selected]);

  useEffect(() => {
    const card = walletRef.current;
    if (!selected || !card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiltCard = card as HTMLDivElement & { vanillaTilt?: VanillaTilt };
    const handleTilt = (event: Event) => {
      const { percentageX, percentageY } = (event as CustomEvent<{
        percentageX: number;
        percentageY: number;
      }>).detail;
      card.style.setProperty("--light-x", `${percentageX}%`);
      card.style.setProperty("--light-y", `${percentageY}%`);
      card.style.setProperty("--light-intensity", String(0.45 + Math.abs(percentageX - 50) / 100));
    };

    card.addEventListener("tiltChange", handleTilt);
    VanillaTilt.init(tiltCard, {
      max: 19,
      speed: 420,
      perspective: 850,
      scale: 1.035,
      glare: true,
      "max-glare": 0.42,
      gyroscope: motionEnabled,
      gyroscopeMinAngleX: -28,
      gyroscopeMaxAngleX: 28,
      gyroscopeMinAngleY: -28,
      gyroscopeMaxAngleY: 28,
      gyroscopeSamples: 6,
      transition: true,
      easing: "cubic-bezier(.03,.98,.52,.99)",
    });

    return () => {
      card.removeEventListener("tiltChange", handleTilt);
      tiltCard.vanillaTilt?.destroy();
    };
  }, [selected, motionEnabled]);

  const isPlaying = Boolean(status?.isPlaying && status.track);
  const current = status?.track ?? history[0] ?? null;
  const recent = history.filter((track) => !current || trackKey(track) !== trackKey(current)).slice(0, 3);

  return (
    <motion.div
      className="listening-panel"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {current ? (
        <div className="listening-list">
          {[current, ...recent].map((track, index) => {
            const active = index === 0 && isPlaying;
            return (
              <button
                className={`listening-row ${index === 0 ? "listening-current" : "listening-history-row"}`}
                key={trackKey(track)}
                type="button"
                onClick={() => setSelected(track)}
                aria-label={`Open album card for ${track.title} by ${track.artist}`}
              >
                <span className="album-art">
                  {track.artwork ? <img src={track.artwork} alt="" loading={index === 0 ? "eager" : "lazy"} /> : <span>{track.title.slice(0, 1).toUpperCase()}</span>}
                  {active && <span className="art-playing-mark" aria-hidden="true">♫</span>}
                </span>
                <span className="listening-details">
                  <span className="listening-state">
                    <i className={active ? "playing-indicator active" : "playing-indicator"} />
                    {index === 0 ? (active ? "NOW PLAYING" : "LAST PLAYED") : index === 1 ? "PREVIOUS" : "EARLIER"}
                  </span>
                  <strong>{track.title}</strong>
                  <span className="listening-artist">{track.artist}{track.album ? ` · ${track.album}` : ""}</span>
                </span>
                <span className="listening-action">
                  {active && <span className="equalizer" aria-label="Playing"><i /><i /><i /><i /></span>}
                  <span className="music-row-open" aria-hidden="true">↗</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="listening-empty">
          <div className="album-art album-empty"><span>♪</span></div>
          <div className="listening-details">
            <div className="listening-state">LISTENING</div>
            <strong>Nothing playing right now</strong>
            <span className="listening-artist">Your current track will appear here.</span>
          </div>
        </div>
      )}

      {typeof document !== "undefined" && createPortal(
      <AnimatePresence>
        {selected && (
          <motion.div
            className="music-wallet-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
          >
            <motion.div
              className="music-wallet-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`Album card for ${selected.title}`}
              initial={{ opacity: 0, y: 28, scale: 0.92, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <div className="music-wallet-toolbar">
                <span>NOW IN YOUR ROTATION</span>
                <div className="music-wallet-toolbar-actions">
                  {motionSupported && (
                    <button
                      type="button"
                      className={motionEnabled ? "music-wallet-motion is-active" : "music-wallet-motion"}
                      onClick={() => void toggleMotion()}
                      aria-pressed={motionEnabled}
                    >
                      <i />{motionEnabled ? "GYRO LIVE" : "ENABLE GYRO"}
                    </button>
                  )}
                  <button type="button" className="music-wallet-close" onClick={() => setSelected(null)} aria-label="Close album card">×</button>
                </div>
              </div>
              <div className="music-wallet-stage">
                <div className="music-wallet-card" ref={walletRef}>
                  {selected.artwork ? (
                    <img className="music-wallet-image" src={selected.artwork} alt="" />
                  ) : (
                    <div className="music-wallet-image music-wallet-fallback">{selected.title.slice(0, 1).toUpperCase()}</div>
                  )}
                  <div className="music-wallet-vignette" />
                  <div className="music-wallet-topline">
                    <span className="music-wallet-chip"><i className={isPlaying && current && trackKey(current) === trackKey(selected) ? "music-live-dot is-live" : "music-live-dot"} />{isPlaying && current && trackKey(current) === trackKey(selected) ? "NOW PLAYING" : "IN THE ARCHIVE"}</span>
                    <span className="music-wallet-index">V · 01</span>
                  </div>
                  <div className="music-wallet-info">
                    <span className="music-wallet-album">{selected.album || "PERSONAL SOUNDTRACK"}</span>
                    <h3>{selected.title}</h3>
                    <p>{selected.artist}</p>
                    <div className="music-wallet-rule" />
                    <div className="music-wallet-bottom">
                      <span>VINITH’S LISTENING ROOM</span>
                      {selected.url && <a href={selected.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>OPEN TRACK ↗</a>}
                    </div>
                  </div>
                  <div className="music-wallet-glass" aria-hidden="true" />
                </div>
              </div>
              <p className="music-wallet-caption">A little piece of what’s playing.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </motion.div>
  );
}
