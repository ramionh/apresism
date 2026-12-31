import Ranking from './ranking'
import {youtube} from '../library'
import './leaderboard.css'
// Keep the public shell static. Personal data loads only through authenticated server actions.
export const metadata={title:'Post Scarcity Economy rankings · America After AI',alternates:{canonical:'https://americaafterai.com/rankings'}}
export default function Page(){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32"/>America After AI</a><a className="channel" href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a className="outline" href="/forum">Open forum →</a></header>
 <main className="board ranking"><div className="intro"><small><i/> The rankings · Post-scarcity economy</small><h1>Which economy works after AI?</h1>
 {/* Establish the same hypothetical conditions before any scores or voting controls. */}
 <p>We judge every model by how well it would work after AI eliminates paid work faster than new jobs appear.</p>
 <details><summary>The future we score against</summary>
 <p>A post-scarcity economy is one where AI and automation can produce enough of many essentials for everyone at very low cost. Having enough to go around still leaves a question. Who gets access when a paycheck is no longer the norm?</p>
 <p>Assume wages and payroll tax revenue fall for years, while land, energy and hands-on care remain scarce.</p>
 <p>These rankings explore that hypothetical future. For existing economies, we ask how their institutions would handle the shock. For individual policies, we ask what each could contribute under the same conditions.</p>
 </details></div>
 <Ranking/></main><footer><a href="/#models">← Model library</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="/forum">Discussions →</a></footer></>
}
