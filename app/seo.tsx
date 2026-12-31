import type {Metadata} from 'next'
import {topics,youtube} from './library'
import {examples,mean,points} from './rankings/score'

export const site='https://americaafterai.com'
export const about='An independent nonprofit think tank studying wealth, ownership and public life in an economy transformed by AI.'
export type Topic=typeof topics[number]

// Every page states its own subject in search results and shared links.
export function page(path:string,title:string,description:string,type:'website'|'article'='website'):Metadata{
 const url=site+path,image={url:site+'/share.jpg',width:1200,height:630,alt:'A classical marble head rising from a city of factories against a vermilion sun'}
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type,siteName:'America After AI',locale:'en_US',images:[image]},twitter:{card:'summary_large_image',title,description,images:[image]}}
}
// End at a sentence or a word so descriptions never stop mid-thought.
export function brief(text:string,limit=155){
 if(text.length<=limit)return text
 const stop=text.lastIndexOf('. ',limit-1)
 return stop>70?text.slice(0,stop+1):text.slice(0,text.lastIndexOf(' ',limit-1)).replace(/[,;:]$/,'')+'…'
}
// Read the same illustrative scores as the leaderboard, including its rounding and ties.
const score=(slug:string)=>Math.round(points(mean(examples[slug][0]))*10)/10
export const standings=topics.map(t=>({topic:t,score:score(t.slug)})).sort((a,b)=>b.score-a.score||a.topic.name.localeCompare(b.topic.name))
 .map((row,_,all)=>({...row,rank:all.findIndex(o=>o.score===row.score)+1,tied:all.filter(o=>o.score===row.score).length>1}))
export const standing=(slug:string)=>standings.find(s=>s.topic.slug===slug)!
export const partLabels=(t:Topic)=>t.slug.startsWith('singularity-')?['What AI wants','Monday in Atlanta','Who gets what','Who decides']:[t.author?'Source summary':'Mechanism','Potential benefit','Failure mode','Proposed test']

// Structured data repeats only what the page already shows its readers.
export const JsonLd=({data}:{data:object|object[]})=><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[data].flat()}).replace(/</g,'\\u003c')}}/>
export const publisher={'@type':'Organization','@id':site+'/#organization',name:'America After AI',url:site,logo:site+'/icon.svg',description:about,sameAs:[youtube]}
export const crumbs=(...items:[string,string][])=>({'@type':'BreadcrumbList',itemListElement:items.map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:site+path}))})
