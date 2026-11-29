import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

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
  const pointerRef = useRef<{ id: number; startX: number; startY: number } | null>(null);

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

  const resetCard = () => {
    const card = walletRef.current;
    if (!card) return;
    card.style.transform = "";
    card.style.setProperty("--light-x", "50%");
    card.style.setProperty("--light-y", "28%");
    card.style.setProperty("--light-intensity", ".7");
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerRef.current = { id: event.pointerId, startX: event.clientX, startY: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerRef.current || pointerRef.current.id !== event.pointerId) return;
    const card = walletRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    const ry = Math.max(-16, Math.min(16, ((px / 100) - .5) * 32));
    const rx = Math.max(-16, Math.min(16, (.5 - py / 100) * 32));
    card.style.transform = "perspective(1100px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) scale(1.025)";
    card.style.setProperty("--light-x", px + "%");
    card.style.setProperty("--light-y", py + "%");
    card.style.setProperty("--light-intensity", ".9");
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const pointer = pointerRef.current;
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.startX;
    const dy = event.clientY - pointer.startY;
    pointerRef.current = null;
    if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      const tracks = [current, ...recent].filter((track): track is Track => Boolean(track));
      const index = tracks.findIndex((track) => trackKey(track) === trackKey(selected!));
      const next = tracks[index + (dx < 0 ? 1 : -1)];
      if (next) setSelected(next);
    }
    resetCard();
  };

  const handlePointerCancel = () => { pointerRef.current = null; resetCard(); };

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
                <span />
                <button type="button" className="music-wallet-close" onClick={() => setSelected(null)} aria-label="Close album card">×</button>
              </div>
              <div className="music-wallet-stage">
                <div className="music-wallet-card" ref={walletRef}
                  onPointerDown={handlePointerDown} onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp} onPointerCancel={handlePointerCancel}
                  onLostPointerCapture={handlePointerCancel}>
                  {selected.artwork ? (
                    <img className="music-wallet-image" src={selected.artwork} alt="" />
                  ) : (
                    <div className="music-wallet-image music-wallet-fallback">{selected.title.slice(0, 1).toUpperCase()}</div>
                  )}
                  <div className="music-wallet-vignette" />
                  <div className="music-wallet-topline">
                    <span className="music-wallet-chip"><i className={isPlaying && current && trackKey(current) === trackKey(selected) ? "music-live-dot is-live" : "music-live-dot"} /></span>
                  </div>
                  <div className="music-wallet-info">
                    {selected.album && <span className="music-wallet-album">{selected.album}</span>}
                    <h3>{selected.title}</h3>
                    <p>{selected.artist}</p>
                    <div className="music-wallet-rule" />
                    {selected.url && <div className="music-wallet-bottom"><a href={selected.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}>Open track ↗</a></div>}
                  </div>
                  <div className="music-wallet-glass" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </motion.div>
  );
}
