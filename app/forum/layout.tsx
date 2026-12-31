import {discord,youtube} from '../library'
// Keep navigation within the publication, with Discord clearly marked as external.
export default function ForumLayout({children}:{children:React.ReactNode}){
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32"/>America After AI</a><a href="/rankings">Rankings</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a className="outline" href={discord}>Join Discord ↗</a></header>{children}<footer><a href="/#models">← Model library</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="/#forum">Propose a model</a></footer></>
}
