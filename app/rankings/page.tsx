import Ranking from './ranking'
import {youtube} from '../library'
import './leaderboard.css'
import {Answers} from './answers'
import {page} from '../seo'
// Keep the public shell static. Personal data loads only through authenticated server actions.
export const metadata=page('/rankings','Economic Models Ranked for Life After AI','Which economy works when AI takes the jobs? See how US capitalism, the Nordic model, basic income and others score on eleven tests.')
export default function Page(){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32" height="32"/>America After AI</a><nav className="channel" aria-label="Main"><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a></nav><a className="outline" href="/forum">Open forum →</a></header>
 <main id="main" className="board ranking"><div className="intro"><small><i/> The rankings · Post-scarcity economy</small><h1>Which economy works after AI?</h1>
 {/* Establish the same hypothetical conditions before any scores or voting controls. */}
 <p>We judge every model by how well it would work after AI eliminates paid work faster than new jobs appear.</p>
 <details><summary>The future we score against</summary>
 <p>A post-scarcity economy is one where AI and automation can produce enough of many essentials for everyone at very low cost. Having enough to go around still leaves a question. Who gets access when a paycheck is no longer the norm?</p>
 <p>Assume wages and payroll tax revenue fall for years, while land, energy and hands-on care remain scarce.</p>
 <p>These rankings explore that hypothetical future. For existing economies, we ask how their institutions would handle the shock. For individual policies, we ask what each could contribute under the same conditions.</p>
 </details></div>
 <Ranking/><Answers/></main><footer><a href="/#models">← Model library</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="/forum">Discussions →</a></footer></>
}
