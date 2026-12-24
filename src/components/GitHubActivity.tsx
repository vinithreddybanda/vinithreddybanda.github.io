import type {Theme} from '../theme'

type Props={theme:Theme}

const palettes={
 light:'f0f0f1,dcdcdf,b8b8bd,85858c,29292e',
 dark:'202124,393a3f,62636a,999aa1,f0f0f2',
}

export function GitHubActivity({theme}:Props){
 const dark=theme==='dark'
 const colors=dark?palettes.dark:palettes.light
 const src=`https://gh-heat.anishroy.com/api/vinithreddybanda/svg?colors=${colors}&darkMode=${dark}&transparent=true&shape=square&radius=5&cellSize=11&cellGap=3&showMonthLabels=true&showDayLabels=true&showLegend=true`

 return <div className="github-activity">
  <a className="github-activity-link" href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer" aria-label="View GitHub profile and contribution history">
   <img src={src} alt="GitHub contributions over the last 12 months, displayed as a monochrome rounded-square activity calendar." loading="lazy" />
  </a>
  <p className="github-activity-caption">Public contribution activity · <a href="https://github.com/vinithreddybanda" target="_blank" rel="noreferrer">View GitHub profile ↗</a></p>
 </div>
}
