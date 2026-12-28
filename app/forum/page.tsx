import {topics,category} from '../library'
export const metadata={title:'Open forum · Apresism',alternates:{canonical:'https://apresism.org/forum'}}
// Each question identifies an ongoing public discussion, even before its first post.
export default function Forum(){
 return <main className="board"><small><i/> Apresism / Open forum</small>
 <h1>Read discussions</h1><p>Choose a question to join the conversation. Bring a source, an objection or an example from your community.</p>
 {['Economic systems and case studies','Policies and practice','Books and research','Fictional economies'].map(title=><section key={title}><h2>{title}</h2>
 {topics.filter(t=>category(t)===title).map(t=><a key={t.slug} className="topic" href={'/forum/'+t.slug}><div><small>{t.name}</small><h3>{t.question}</h3></div><span aria-hidden="true">→</span></a>)}</section>)}</main>
}
