import {page} from '../seo'
import {topics,category} from '../library'
// Jump links keep the long list reachable on a phone.
const groups=[['systems','Economic systems and case studies'],['policies','Policies and practice'],['books','Books and research'],['fiction','Fictional economies']]
export const metadata=page('/forum','Open Forum on Economics After AI · America After AI','Join public discussions about work, ownership and income after AI. Pick an economic model and bring a source, an objection or an example.')
// Each question identifies an ongoing public discussion, even before its first post.
export default function Forum(){
 return <main id="main" className="board"><small><i/> America After AI / Open forum</small>
 <h1>Read discussions</h1><p>Choose a question to join the conversation. Bring a source, an objection or an example from your community.</p>
 <p className="jumps">{groups.map(([id,title])=><a key={id} href={'#'+id}>{title} ↓</a>)}</p>
 {groups.map(([id,title])=><section key={id} id={id}><h2>{title}</h2>
 {topics.filter(t=>category(t)===title).map(t=><a key={t.slug} className="topic" href={'/forum/'+t.slug}><div><small>{t.name}</small><h3>{t.question}</h3></div><span aria-hidden="true">→</span></a>)}</section>)}</main>
}
