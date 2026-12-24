export type Theme = 'light' | 'dark'

const TURN = {
  // Exact values from bilalgursen/liquid-glass/src/site/theme.ts.
  look: 'band' as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}

const PALETTE = {
  dark: {
    a: [0.6845, 0.4668, 0.5485],
    b: [0.3523, 0.3275, 0.4449],
    c: [0.5, 0.5, 0.5],
    d: [0.8777, 0.2144, 0.525],
  },
  light: {
    a: [0.2145, 0.5587, 0.8347],
    b: [0.258, 0.2285, 0.173],
    c: [0.5, 0.5, 0.5],
    d: [0.3511, 0.9302, 0.6401],
  },
}

const sweep = () => import('./components/liquid-glass/glass-sweep')
export const warmTheme = () => void sweep().catch(() => {})

export function setTheme(t: Theme, update: (t: Theme) => void) {
  document.documentElement.setAttribute('data-theme', t)
  document.documentElement.style.colorScheme = t
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute('content', t === 'dark' ? '#08090a' : '#fbfbfc')
  }
  try {
    localStorage.setItem('portfolio-theme', t)
  } catch {}
  update(t)

  const swap = new ResizeObserver(() => {
    swap.disconnect()
    for (const animation of document.getAnimations()) {
      if (animation instanceof CSSTransition) animation.finish()
    }
  })
  swap.observe(document.documentElement)
}

/**
 * Same origin, timing, band, palettes and fallback as the upstream theme demo.
 * The control is the lean origin; the band travels from the top.
 */
export function turnTheme(t: Theme, control: Element, update: (t: Theme) => void) {
  sweep().then(
    ({ sweepFrom, sweepPage }) => {
      const { at, keep, above } = sweepFrom(control, 'center')
      const played = sweepPage({
        at,
        keep,
        above,
        from: 'top',
        colors: null,
        tune: { ...TURN, palette: PALETTE[t] },
        work: Promise.resolve(),
        change: () => setTheme(t, update),
      })
      if (!played) setTheme(t, update)
    },
    () => setTheme(t, update),
  )
}
