import {Episode} from '../../rankings/leaderboard'
import {notFound} from 'next/navigation'
import {category,topics,youtube} from '../../library'
import {examples,metrics,points,reasons} from '../../rankings/score'
import {JsonLd,brief,crumbs,page,partLabels,publisher,site,standing,standings} from '../../seo'
import '../models.css'
type Props={params:Promise<{slug:string}>}
// Build one readable page per known model. Anything else is a 404.
export const dynamicParams=false
export const generateStaticParams=()=>topics.map(({slug})=>({slug}))
const find=async(params:Props['params'])=>{const {slug}=await params;return topics.find(t=>t.slug===slug)}
export async function generateMetadata({params}:Props){
 const topic=await find(params)
 if(!topic)return {}
 return page('/models/'+topic.slug,topic.name+' after AI: score and review',brief(`Scores ${standing(topic.slug).score.toFixed(1)} out of 100. ${examples[topic.slug][1]}`),'article')
}
export default async function Model({params}:Props){
 const topic=await find(params)
 if(!topic)notFound()
 const {slug,name}=topic,{score,rank,tied}=standing(slug),[ratings,verdict]=examples[slug]
 const us=standing('us-capitalism').score,at=standings.findIndex(s=>s.topic.slug===slug)
 // Link to the closest scores so each review leads to a useful comparison.
 const near=standings.map((s,i)=>({...s,gap:Math.abs(i-at)})).filter(s=>s.gap).sort((a,b)=>a.gap-b.gap).slice(0,4).sort((a,b)=>a.rank-b.rank)
 return <><header><a className="brand" href="/"><img src="/icon.svg" alt="" width="32" height="32"/>America After AI</a><nav className="channel" aria-label="Main"><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a></nav><a className="outline" href="/rankings">See the rankings →</a></header>
 <main id="main" className="board model">
  <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/rankings">Rankings</a> / <span aria-current="page">{name}</span></nav>
  <small><i/> {category(topic)}</small>
  {/* Offer the same on-page player as the rankings for published episodes. */}
  <h1>{name}<Episode slug={slug} name={name}/></h1>
  {topic.author&&<p className="by">{topic.author}</p>}
  <p className="answer"><b>{name} scores {score.toFixed(1)} out of 100</b> in our AI-judged rankings of economies after widespread job loss. That is {tied?'tied for ':''}number {rank} of {topics.length}{slug==='us-capitalism'?'.':`. US capitalism scores ${us.toFixed(1)}.`}</p>
  <p>{verdict}</p>
  <section><h2>{topic.question}</h2>
   {topic.parts.map((part,i)=><div key={i}><h3>{partLabels(topic)[i]}</h3><p>{part}</p></div>)}
   {slug==='common-freedom'&&<p><a className="line" href="/#common-freedom">Read the full plan →</a></p>}
   {slug==='half-tax'&&<p><a className="line" href="/half-tax-2.html">Read the full policy brief →</a></p>}
  </section>
  <section><h2>How {name} scores on each test</h2>
   <p>These are illustrative AI judgments, not votes or forecasts. All {metrics.length} tests carry equal weight and run from 0 to 100.</p>
   <dl>{metrics.map(([label,question],i)=><div key={label}><dt>{label} <b>{points(ratings[i])}</b></dt><dd><em>{question}</em> {reasons[slug][label]}</dd></div>)}</dl>
  </section>
  <section><h2>Sources</h2><ul>{topic.refs.map(([title,url,note])=><li key={url}><a href={url} {...(url.startsWith('/')?{}:{target:'_blank',rel:'noopener noreferrer'})}>{title}</a><br/>{note}</li>)}</ul></section>
  <section><h2>Models with similar scores</h2><ul>{near.map(s=><li key={s.topic.slug}><a href={'/models/'+s.topic.slug}>{s.topic.name}</a>, {s.score.toFixed(1)}</li>)}</ul>
   <p><a className="line" href={'/forum/'+slug}>Discuss {name} →</a></p></section>
 </main>
 <footer><a href="/rankings">← All rankings</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="/forum">Discussions →</a></footer>
 <JsonLd data={[publisher,crumbs(['Home','/'],['Rankings','/rankings'],[name,'/models/'+slug]),{'@type':'Article',headline:name+' after AI: score and review',description:verdict,url:site+'/models/'+slug,image:site+'/share.jpg',about:name,author:{'@id':site+'/#organization'},publisher:{'@id':site+'/#organization'},citation:topic.refs.map(([,url])=>new URL(url,site).href)}]}/>
 </>
}
