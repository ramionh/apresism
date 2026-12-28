import Ranking from './ranking'
// Keep the public shell static. Personal data loads only through authenticated server actions.
export const metadata={title:'Model rankings · Apresism',alternates:{canonical:'https://apresism.org/rankings'}}
export default function Page(){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32"/>Apresism</a><a className="outline" href="/forum">Open forum →</a></header>
 <main className="board ranking"><small><i/> Community rankings</small><h1>Which model works best?</h1>
 <p>Compare models across eleven criteria, including social justice, equality and egalitarianism. Sign in to cast your own votes.</p>
 <Ranking/></main><footer><a href="/#models">← Model library</a><a href="/forum">Discussions →</a></footer></>
}
