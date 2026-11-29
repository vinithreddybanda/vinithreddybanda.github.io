import { useEffect, useRef, useState } from "react";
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
    if (!selected) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selected]);

  useEffect(() => {
    const card = walletRef.current;
    if (!selected || !card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tiltCard = card as HTMLDivElement & { vanillaTilt?: VanillaTilt };
    VanillaTilt.init(tiltCard, {
      max: 7,
      speed: 650,
      perspective: 1200,
      scale: 1.015,
      glare: true,
      "max-glare": 0.13,
      gyroscope: false,
      transition: true,
      easing: "cubic-bezier(.03,.98,.52,.99)",
    });

    return () => tiltCard.vanillaTilt?.destroy();
  }, [selected]);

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
        <div className="music-showcase">
          <button
            className="music-feature-card"
            type="button"
            onClick={() => setSelected(current)}
            aria-label={`Open details for ${current.title} by ${current.artist}`}
          >
            {current.artwork ? (
              <img className="music-feature-image" src={current.artwork} alt="" loading="eager" />
            ) : (
              <span className="music-feature-fallback" aria-hidden="true">{current.title.slice(0, 1).toUpperCase()}</span>
            )}
            <span className="music-feature-shade" />
            <span className="music-feature-topline">
              <span className="music-live-label"><i className={isPlaying ? "music-live-dot is-live" : "music-live-dot"} />{isPlaying ? "LISTENING NOW" : "LAST PLAYED"}</span>
              <span className="music-open-mark" aria-hidden="true">↗</span>
            </span>
            <span className="music-feature-copy">
              <span className="music-feature-kicker">{current.album || "ON REPEAT, LATELY"}</span>
              <strong>{current.title}</strong>
              <span>{current.artist}</span>
            </span>
            <span className="music-feature-hint">TAP TO OPEN THE ALBUM CARD</span>
          </button>

          {recent.length > 0 && (
            <div className="music-history">
              <div className="music-history-heading">RECENTLY PLAYED <span>· {recent.length}</span></div>
              {recent.map((track) => (
                <button className="music-history-row" key={trackKey(track)} type="button" onClick={() => setSelected(track)}>
                  <span className="music-history-art">
                    {track.artwork ? <img src={track.artwork} alt="" loading="lazy" /> : <span>{track.title.slice(0, 1).toUpperCase()}</span>}
                  </span>
                  <span className="music-history-copy"><strong>{track.title}</strong><small>{track.artist}</small></span>
                  <span className="music-history-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="listening-empty">
          <div className="music-empty-art" aria-hidden="true">♫</div>
          <div className="listening-details">
            <div className="listening-state">YOUR LISTENING SPACE</div>
            <strong>Nothing playing right now</strong>
            <span className="listening-artist">The next track will find its place here.</span>
          </div>
        </div>
      )}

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
                <button type="button" className="music-wallet-close" onClick={() => setSelected(null)} aria-label="Close album card">×</button>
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
      </AnimatePresence>
    </motion.div>
  );
}
