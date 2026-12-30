import Ranking from './ranking'
// Keep the public shell static. Personal data loads only through authenticated server actions.
export const metadata={title:'Post Scarcity Economy rankings · America After AI',alternates:{canonical:'https://americaafterai.com/rankings'}}
export default function Page(){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32"/>America After AI</a><a className="outline" href="/forum">Open forum →</a></header>
 <main className="board ranking"><small><i/> Model rankings</small><h1><strong style={{fontWeight:700}}>Post Scarcity Economy</strong></h1>
 {/* Establish the same hypothetical conditions before any scores or voting controls. */}
 <div style={{maxWidth:'78ch'}}>
 <p>A post-scarcity economy is one where AI and automation can produce enough of many essentials for everyone at very low cost. Having enough to go around still leaves a question. <strong>Who gets access when a paycheck is no longer the norm?</strong></p>
 <p>We judge every model by how well it would work after AI eliminates paid work faster than new jobs appear. Assume wages and payroll tax revenue fall for years, while land, energy and hands-on care remain scarce.</p>
 <p>These rankings explore that hypothetical future. For existing economies, we ask how their institutions would handle the shock. For individual policies, we ask what each could contribute under the same conditions.</p>
 </div>
 <Ranking/></main><footer><a href="/#models">← Model library</a><a href="/forum">Discussions →</a></footer></>
}
