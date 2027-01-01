'use client'
import {useState} from 'react'
import {createPortal} from 'react-dom'
import {metrics} from './score'

// Share one episode map across the homepage, rankings and model pages.
const episodes:Record<string,string>={
 'basic-income':'B1A8RGd6Llw',
 'basic-services':'MNMnDM0v4d0',
 'us-capitalism':'yde6lEeKkLc',
 'nordic-welfare':'OwNK6Mbjsqg',
 'democratic-socialism':'ubu0Rk9cvhc',
 'star-trek':'XqpEIfiAWpY',
 'zero-marginal-cost':'kmggjfvkoo8',
 'singularity-utopia':'HeIk-l-HaDw',
 'half-tax-republic':'7N9sEY7rXO4'
}

export function Episode({slug,name}:{slug:string,name:string}){
 const id=episodes[slug]
 const [playing,setPlaying]=useState(false)
 if(!id)return null
 const label='Watch the YouTube video for '+name
 return <>
  <button type="button" aria-label={label} title={label} aria-haspopup="dialog" onClick={()=>setPlaying(true)}
   style={{display:'inline-grid',placeItems:'center',flex:'none',width:36,minHeight:40,padding:0,verticalAlign:'middle'}}>
   <svg aria-hidden="true" width="23" height="17" viewBox="0 0 24 18"><rect x="0" y="1" width="24" height="16" rx="4.5" fill="#f03"/><path d="M10 5.5L16 9l-6 3.5Z" fill="white"/></svg>
  </button>
  {/* Mount only on demand. Removing the iframe stops playback on close or Escape. */}
  {playing&&createPortal(<dialog ref={openPlayer} aria-label={label} onClose={()=>setPlaying(false)}
   onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}
   style={{width:'min(94vw,960px,calc((94dvh - 72px) * 16 / 9))',padding:0,border:0,borderRadius:14,background:'#f7f5ed',color:'#191915',overflow:'hidden'}}>
   <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:'6px 8px 6px 18px'}}>
    <strong>{name}</strong>
    <button type="button" aria-label="Close video" style={{fontSize:28,textDecoration:'none',padding:0,width:44,height:44,flex:'none'}} onClick={e=>e.currentTarget.closest('dialog')?.close()}>×</button>
   </div>
   <iframe title={label} src={'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0'}
    style={{display:'block',width:'100%',aspectRatio:'16 / 9',border:0,background:'black'}}
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>
  </dialog>,document.body)}
 </>
}

// Use native modal focus and keep the player outside the sticky table headers.
function openPlayer(node:HTMLDialogElement|null){if(node&&!node.open)node.showModal()}

export type Row={slug:string,name:string,author:string,score:number,count:number,active:boolean,overall:number|null,cells:(number|null)[]}

// Group models by what they are, so a real country is never mistaken for a novel.
const places=['us-capitalism','china','nordic-welfare','laos','vietnam','cuba','switzerland','singapore','hong-kong']
const proposals=['common-freedom','half-tax','half-tax-republic','citizens-lottery','citizen-founder-homestead','physical-abundance-pact','universal-capitalist-republic','civic-renaissance']
const kinds=['All models','Real economies','Policies and theories','New proposals','Fiction']
const kindOf=(r:{slug:string,author:string})=>places.includes(r.slug)?1:proposals.includes(r.slug)?3:r.slug==='another-now'||r.author.startsWith('Fiction')?4:2
const home='us-capitalism',top=10
// Chart labels drop subtitles. The table and tooltips keep the full name.
const short=(name:string)=>name.replace(/ \(.*\)$/,'').replace(/ · .*$/,'').replace(/^The /,'')
const Mark=({kind}:{kind:number})=><span className={'mark k'+kind} role="img" aria-label={kinds[kind]} title={kinds[kind]}/>
const Bar=({value}:{value:number})=><span className="track" aria-hidden="true"><span style={{width:Math.max(value,.6)+'%'}}/></span>

export default function Leaderboard({rows,view,setView,metric,setMetric,loading,busy,open,refresh}:{rows:Row[],view:number,setView:(v:number)=>void,metric:number,setMetric:(m:number)=>void,loading:boolean,busy:boolean,open:(slug:string,index:number)=>void,refresh:()=>void}){
 const [kind,setKind]=useState(0),[query,setQuery]=useState(''),[all,setAll]=useState(false)
 const [sort,setSort]=useState({column:-2,up:false})
 const scored=view>=2,unit=scored?'':'%'
 // Ranks always refer to the full field. Filtering hides rows without renumbering them.
 const ranked=rows.filter(r=>r.active)
 const rank=(r:Row)=>ranked.findIndex(o=>o.score===r.score)+1
 const place=(r:Row)=>{const n=rank(r);return ranked.filter(o=>o.score===r.score).length>1?'tied for '+n:'rank '+n}
 // Show two supporting columns, never repeating the one being ranked.
 const extras=!scored?[]:metric<0?[0,1]:[-1,metric===0?1:0]
 const label=(i:number)=>i<0?'Overall':metrics[i][0]
 const cell=(r:Row,i:number)=>i<0?r.overall:r.cells[i]
 const column=extras.includes(sort.column)?sort.column:-2
 const term=query.trim().toLowerCase()
 const matches=rows.filter(r=>(!kind||kindOf(r)===kind)&&(!term||r.name.toLowerCase().includes(term)))
 const value=(r:Row)=>column===-2?(r.active?r.score:null):cell(r,column)
 // Stable sorting keeps the ranked order within equal values and leaves unrated rows last.
 const sorted=column===-2&&!sort.up?matches:[...matches].sort((a,b)=>{
  const x=value(a),y=value(b)
  return x===null||y===null?Number(x===null)-Number(y===null):(x-y)*(sort.up?1:-1)
 })
 const shown=all||term?sorted:sorted.slice(0,15)
 const us=rows.find(r=>r.slug===home)!,first=ranked[0]
 const leaders=first?ranked.filter(r=>r.score===first.score).length:0
 const real=ranked.find(r=>kindOf(r)===1&&r.slug!==home)
 const next=ranked.find(r=>r.score<first?.score)
 // Finish the chart with the US so every reader has a familiar yardstick.
 const bars=ranked.slice(0,top)
 if(us.active&&!bars.includes(us))bars.push(us)
 const title=['Favorite votes','Head-to-head record','Community score','AI-judged score'][view]
 const show=(slug:string)=>open(slug,scored?metric:-1)
 const heading=(i:number,text:string)=><th scope="col" className="num" key={i} aria-sort={column===i?(sort.up?'ascending':'descending'):undefined}><button onClick={()=>setSort({column:i,up:column===i&&!sort.up})}>{text} <span aria-hidden="true">{column===i?(sort.up?'↑':'↓'):'↕'}</span></button></th>
 return <section className="lb" id="leaderboard" aria-label="Leaderboard">
  <div className="sources" role="group" aria-label="Who is scoring">{[[3,'AI scores'],[2,'Community ratings'],[1,'Head-to-head'],[0,'Favorites']].map(([v,name])=><button key={v} disabled={busy} aria-pressed={view===v} onClick={()=>setView(v as number)}>{name}</button>)}</div>
  {scored&&<div className="chips" role="group" aria-label="Rank by">{[-1,...metrics.map((_,i)=>i)].map(i=><button key={i} aria-pressed={metric===i} onClick={()=>{setMetric(i);setSort({column:-2,up:false})}}>{label(i)}</button>)}</div>}
  <div className="card">
   <div className="cardHead"><h2>{title}{scored&&metric>=0&&' · '+label(metric)}</h2><button disabled={busy} onClick={refresh}>Refresh ↻</button></div>
   <p className="hint">{scored?(metric<0?'The average of eleven equally weighted criteria, from 0 to 100.':metrics[metric][1]):view===0?'Each account picks one favorite.':'Share of matchups won. A tie counts as half.'}{view===3&&' These are illustrative AI judgments, not votes.'}</p>
   {!first?<p className="none" role="status">{loading?'Loading votes…':'No votes here yet. Cast the first one below.'}</p>:<>
   <div className="picks">
    {[{tag:leaders>1?'Joint leader':'Leader',r:first,text:leaders>1?`Shares the top score with ${leaders-1} other${leaders>2?'s':''}.`:next?`${(first.score-next.score).toFixed(1)} points ahead of the next model.`:'The only model with votes so far.'},
     {tag:'Best real economy',r:real,text:real?`Outside the US, ${place(real)} of ${ranked.length}.`:''},
     {tag:'Where the US stands',r:us.active?us:undefined,text:us.active?`${place(us)[0].toUpperCase()+place(us).slice(1)} of ${ranked.length}.`:''}
    ].map(({tag,r,text})=>r&&<div key={tag}><span className="tag">{tag}</span><button onClick={()=>show(r.slug)}>{short(r.name)}</button><span><b>{r.score.toFixed(1)}{unit}</b> {text}</span></div>)}
   </div>
   <div className="chart" role="group" aria-label={`Top models and US capitalism, ${title}`}>
    <div className="grid" aria-hidden="true">{[100,75,50,25,0].map(n=><span key={n} style={{bottom:n+'%'}}>{n}</span>)}</div>
    {bars.map(r=><button key={r.slug} className={r.slug===home?'us':undefined} onClick={()=>show(r.slug)} aria-label={`${r.name}, ${r.score.toFixed(1)}${unit}, ${place(r)}`}>
     <span className="plot"><span className="column" style={{height:r.score+'%'}}><b>{r.score.toFixed(1)}</b></span></span>
     <span className="name"><Mark kind={kindOf(r)}/>{short(r.name)}</span>
     <span className="tip" aria-hidden="true">{r.name}<br/>{r.score.toFixed(1)}{unit}, {place(r)}</span>
    </button>)}
   </div></>}
   <div className="filters"><div role="group" aria-label="Type of model">{kinds.map((k,i)=><button key={k} aria-pressed={kind===i} onClick={()=>setKind(i)}>{i>0&&<Mark kind={i}/>}{k}</button>)}</div>
    <input type="search" aria-label="Find a model" placeholder="Find a model" value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <p className="sr" role="status">{(term||kind>0)&&sorted.length?sorted.length+(sorted.length===1?' model matches.':' models match.'):''}</p>
   <table className={extras.length?'wide':undefined}><thead><tr><th scope="col">Rank</th><th scope="col">Model</th>{heading(-2,scored?label(metric):view?'Win rate':'Vote share')}{extras.map(i=>heading(i,label(i)))}{!extras.length&&<th scope="col" className="num">{view?'Matches':'Votes'}</th>}</tr></thead>
    <tbody>{shown.map(r=>{const n=r.active?rank(r):0;return <tr key={r.slug} className={r.slug===home?'us':undefined}>
     <td><span className={'rank'+(n&&n<4?' r'+n:'')}>{n||'—'}</span></td>
     <th scope="row"><span className="who"><Mark kind={kindOf(r)}/><button onClick={()=>show(r.slug)} disabled={!r.active}>{r.name}</button><Episode slug={r.slug} name={r.name}/></span></th>
     <td className="main">{r.active?<span className="meter"><b>{r.score.toFixed(1)}</b><Bar value={r.score}/></span>:'—'}</td>
     {extras.map(i=>{const v=cell(r,i);return <td key={i} className="extra">{v===null?'—':<span className="meter"><button aria-label={`${r.name}, ${label(i)}, ${v} out of 100. See why`} onClick={()=>open(r.slug,i)}>{v.toFixed(i<0||v%1?1:0)}</button><Bar value={v}/></span>}</td>})}
     {!extras.length&&<td className="extra">{r.count}</td>}
    </tr>})}</tbody></table>
   {!shown.length&&<p className="none" role="status">No model matches. Try another name or type.</p>}
   {!term&&sorted.length>15&&<button className="more" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'Show fewer':'View all '+sorted.length}</button>}
  </div>
 </section>
}
