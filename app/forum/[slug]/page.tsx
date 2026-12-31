import {topics} from '../../library'
import {notFound} from 'next/navigation'
import Discussion from '../discussion'
import {brief,page} from '../../seo'
type Props={params:Promise<{slug:string}>}
// Resolve the route against known models before loading any comments.
export async function generateMetadata({params}:Props){
 const {slug}=await params
 const topic=topics.find(t=>t.slug===slug)
 return topic?page('/forum/'+slug,'Discussion: '+topic.name+' · America After AI',brief(topic.question+' Read and join the public discussion of '+topic.name+'.')):{title:'Discussion · America After AI'}
}
export default async function Topic({params}:Props){
 const {slug}=await params
 const topic=topics.find(t=>t.slug===slug)
 if(!topic)notFound()
 return <main id="main" className="board thread"><a className="line" href="/forum">← All discussions</a>
 <small><i/>{topic.name}</small><h1>{topic.question}</h1>
 <p>{topic.parts[0]}</p>
 <a className="line" href={'/models/'+slug}>Read the full review and sources →</a>
 <Discussion slug={slug}/></main>
}
