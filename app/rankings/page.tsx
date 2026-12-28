import Ranking from './ranking'
// Keep the public shell static. Personal data loads only through authenticated server actions.
export const metadata={title:'Model rankings · Apresism',alternates:{canonical:'https://apresism.org/rankings'}}
export default function Page(){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32"/>Apresism</a><a className="outline" href="/forum">Open forum →</a></header>
 <main className="board ranking"><small><i/> Community rankings</small><h1>Which model works best?</h1>
 <p>Pick a favorite, compare two ideas or rate a model on eight criteria, including the free flow of goods and capital. You can explore every result before signing in.</p>
 <Ranking/></main><footer><a href="/#models">← Model library</a><a href="/forum">Discussions →</a></footer></>
}
