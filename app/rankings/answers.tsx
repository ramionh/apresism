import {metrics} from './score'
import {topics} from '../library'
import {JsonLd,crumbs,publisher,site,standing,standings} from '../seo'
import '../models/models.css'
// Derive every figure from the scores so the answers cannot drift from the table.
const [first,second]=standings,us=standing('us-capitalism'),nordic=standing('nordic-welfare')
const points=(n:number)=>n.toFixed(1)
const lead=standings.filter(s=>s.topic.slug!=='us-capitalism'&&s.score<us.score).length
const faq:[string,string][]=[
 ['Which economic model scores highest after AI?',`${first.topic.name} leads with ${points(first.score)} out of 100, followed by ${second.topic.name} with ${points(second.score)}. ${first.topic.slug==='singularity-utopia'?'Singularity: Utopia is a fictional best case. Its score describes life if cooperation succeeds everywhere and says nothing about how likely that is.':''}`],
 ['How does US capitalism score?',`US capitalism scores ${points(us.score)} out of 100, ${us.tied?'tied for ':''}number ${us.rank} of ${topics.length}. ${lead} models score lower. It rates highly for scaling up AI output and poorly for fairness, because many households lose the income to buy what machines produce.`],
 ['How does the Nordic welfare model compare?',`The Nordic welfare model scores ${points(nordic.score)}, which is ${points(nordic.score-us.score)} points above US capitalism. Public services cushion lost wages, though they would need funding from automated output as employment falls.`],
 ['How are the scores calculated?',`Each model gets a rating from 1 to 5 on ${metrics.length} tests: ${metrics.map(([m])=>m.toLowerCase()).join(', ')}. Ratings convert to a 0 to 100 scale and the overall score is their equally weighted average.`],
 ['Are these rankings a prediction?','No. They are illustrative AI judgments about a hypothetical future in which AI removes paid work faster than new jobs appear. Community votes are counted and shown separately.']
]
export const Answers=()=><>
 <section className="faq"><h2>Common questions</h2>{faq.map(([q,a])=><div key={q}><h3>{q}</h3><p>{a}</p></div>)}</section>
 <section className="index"><h2>Read every model review</h2><ul className="everyModel">{[...standings].sort((a,b)=>a.topic.name.localeCompare(b.topic.name)).map(({topic,score})=><li key={topic.slug}><a href={'/models/'+topic.slug}>{topic.name}</a>, {points(score)}</li>)}</ul></section>
 <JsonLd data={[publisher,crumbs(['Home','/'],['Rankings','/rankings']),
  {'@type':'ItemList',name:'Economic models ranked for life after AI',url:site+'/rankings',numberOfItems:standings.length,itemListOrder:'https://schema.org/ItemListOrderDescending',itemListElement:standings.map((s,i)=>({'@type':'ListItem',position:i+1,name:s.topic.name,url:site+'/models/'+s.topic.slug}))},
  {'@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}]}/>
</>
