export type Theme='light'|'dark'

// The theme turn uses the original Liquid Glass Distortion Wave, opening as a
// ring at the exact pointer position. The wave carries the sparkle field.
const TURN={
 look:'wave' as const,
 from:'center' as const,
 gather:0,
 hold:1,
 strike:1,
 snap:0,
 release:240,
 run:2400,
 wave:{
  anticipation:0,
  travel:2.65,
  linger:0.1,
  rimFade:2.2,
  pull:0,
  inhale:0,
  gatherGlow:0,
  gatherDots:0,
  amplitude:28,
  lensWidth:128,
  aberration:0.72,
  swell:19,
  blur:15,
  blurAhead:70,
  blurBehind:190,
  lead:112,
  tail:250,
  strength:0.88,
  rimWidth:17,
  rimUnevenness:1.15,
  rimStrength:0.95,
  rimSoftness:270,
  rimPulse:0.8,
  hairlineWidth:1.9,
  hairlineOpacity:1,
  hairlineWhite:1,
  hairlineLinger:0.72,
  hairlineFade:2.4,
  particleCount:156,
  particleSize:2.15,
  particleReach:190,
  particleFlight:42,
  particleGap:20,
  particleLife:2.75,
  particleSpread:0.92,
 },
}
const PALETTE={dark:{a:[.6845,.4668,.5485],b:[.3523,.3275,.4449],c:[.5,.5,.5],d:[.8777,.2144,.525]},light:{a:[.2145,.5587,.8347],b:[.258,.2285,.173],c:[.5,.5,.5],d:[.3511,.9302,.6401]}}
const sweep=()=>import('./components/liquid-glass/glass-sweep')
export const warmTheme=()=>void sweep().catch(()=>{})
function applyTheme(t:Theme,update:(t:Theme)=>void){document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=t;document.querySelector('meta[name="theme-color"]')?.setAttribute('content',t==='dark'?'#08090a':'#fbfbfc');try{localStorage.setItem('portfolio-theme',t)}catch{}update(t);const swap=new ResizeObserver(()=>{swap.disconnect();for(const a of document.getAnimations())if(a instanceof CSSTransition)a.finish()});swap.observe(document.documentElement)}
export function turnTheme(t:Theme,control:Element,update:(t:Theme)=>void,origin?:{x:number;y:number}){
 sweep().then(({sweepFrom,sweepPage})=>{
  const source=sweepFrom(control,'center')
  const at=origin??source.at
  const played=sweepPage({...source,at,under:null,from:'center',colors:null,tune:{...TURN,palette:PALETTE[t]},work:Promise.resolve(),change:()=>applyTheme(t,update)})
  if(!played)applyTheme(t,update)
 },()=>applyTheme(t,update))
}
