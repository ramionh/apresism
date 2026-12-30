import {topics} from '../../library'
import {notFound} from 'next/navigation'
import Discussion from '../discussion'
type Props={params:Promise<{slug:string}>}
// Resolve the route against known models before loading any comments.
export async function generateMetadata({params}:Props){
 const {slug}=await params
 return {title:(topics.find(t=>t.slug===slug)?.name||'Discussion')+' · America After AI',alternates:{canonical:'https://americaafterai.com/forum/'+slug}}
}
export default async function Topic({params}:Props){
 const {slug}=await params
 const topic=topics.find(t=>t.slug===slug)
 if(!topic)notFound()
 return <main className="board thread"><a className="line" href="/forum">← All discussions</a>
 <small><i/>{topic.name}</small><h1>{topic.question}</h1>
 <p>{topic.parts[0]}</p>
 <a className="line" href={'/#'+slug}>Read the full review and sources →</a>
 <Discussion slug={slug}/></main>
}
