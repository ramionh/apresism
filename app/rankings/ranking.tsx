'use client'
import {useEffect,useState,useRef} from 'react'
import {board,login,vote} from './actions'
import {topics} from '../library'
import {reasons,examples,metrics,pairKey,points,mean} from './score'

// Share the reference styling across the comparison and ranking tables.
const benchmark={
 backgroundColor:'#ffdfbd',boxShadow:'inset 4px 0 #bd3917, inset 0 1px #bd3917, inset 0 -1px #bd3917',fontWeight:700
}
const views=['Favorites','Head-to-head','Ratings','Illustrative scores']
const descriptions=[
 'Which model would best protect access to essentials after widespread AI job losses? Choose one favorite. The percentage is its share of all current favorite votes.',
 'Which model would serve more people if AI displaced most paid work? Choose one or call a tie. Each pair counts once per account. A win earns one point and a tie earns half. The score is points divided by matches, as a percentage.',
 'Assume AI has displaced paid work for years. Rate every criterion from 1 (very weak) to 5 (excellent). Each step adds 25 points, from 0 to 100. Overall scores average available criteria equally. Earlier general ballots are kept separate from this scenario. A dash means no ratings yet. Re-rating replaces your scorecard.',
 'These are illustrative AI judgments about life after widespread wage loss, separate from all community votes. Each criterion runs from 1 to 5 and each step adds 25 points from 0 to 100. All eleven criteria have equal weight. For openness, 1 means tightly restricted, 3 means mixed or unspecified and 5 means broadly open. Select a model below to see the reasoning.'
]
type State=Awaited<ReturnType<typeof board>>
const find=(slug:string)=>topics.find(t=>t.slug===slug)!
// Leave new criteria unanswered when loading an earlier scorecard.
const empty=(saved?:number[])=>metrics.map((_,i)=>saved?.[i]??0)
export default function Ranking(){
 // Pinning a model is independent of voting or editing a scorecard.
 const [pinned,setPinned]=useState('us-capitalism')
 const [data,setData]=useState<State|null>(null),[view,setView]=useState(3),[metric,setMetric]=useState(-1)
 const [a,setA]=useState(topics[6].slug),[b,setB]=useState(topics[0].slug),[values,setValues]=useState(()=>empty())
 const [note,setNote]=useState(''),[busy,setBusy]=useState(false),[create,setCreate]=useState(false),[error,setError]=useState('')
 const dialog=useRef<HTMLDialogElement>(null),panel=useRef<HTMLElement>(null)
 async function refresh(){
  try{const d=await board();setData(d);return d}
  catch{setNote('Rankings could not be refreshed. Please retry.');return null}
 }
 useEffect(()=>{void refresh()},[])
 function select(slug:string){
  if(slug===b)setB(a)
  setA(slug);setValues(empty(data?.mine.ratings[slug]));setNote('')
 }
 function signIn(register=false){setCreate(register);setError('');dialog.current?.showModal()}
 async function authenticate(form:FormData){
  setBusy(true);setError('');setNote('')
  try{
   const message=await login(form)
   if(message){setError(message);return}
   dialog.current?.close()
   const result=await refresh()
   if(form.get('mode')==='logout')setValues(empty())
   else if(result){if(!values.some(Boolean))setValues(empty(result.mine.ratings[a]));setNote('Signed in. Confirm your choice below.')}
  }catch{const msg='Could not update your session. Try again.';setError(msg);setNote(msg)}
  finally{setBusy(false)}
 }
 async function cast(pick=''){
  if(!data?.name){signIn();return}
  setBusy(true);setNote('')
  try{
   const message=await vote(['favorite','pair','rate'][view],a,b,pick,values,'post-scarcity-v1')
   if(message){setNote(message);return}
   if(await refresh())setNote('Your vote is saved. Rankings updated.')
  }catch{setNote('Could not confirm your vote. Refresh to check your ballot.')}
  finally{setBusy(false)}
 }
 // Prefer unseen pairs and randomize their left/right placement.
 function nextPair(){
  const pairs=topics.flatMap((t,i)=>topics.slice(i+1).map(u=>[t.slug,u.slug])).filter(([x,y])=>pairKey(x,y)!==pairKey(a,b))
  const fresh=pairs.filter(([x,y])=>!data?.mine.pairs[pairKey(x,y)])
  const pool=fresh.length?fresh:pairs
  const pair=pool[Math.floor(Math.random()*pool.length)]
  if(Math.random()<.5)pair.reverse()
  select(pair[0]);setB(pair[1])
 }
 const options=(exclude='')=>topics.filter(t=>t.slug!==exclude).map(t=><option key={t.slug} value={t.slug}>{t.name}</option>)
 const choice=data?.mine.pairs[pairKey(a,b)]
 // One dialog serves both tables and the individual scorecard.
 const [detail,setDetail]=useState<{slug:string,index:number}|null>(null)
 const explain=(slug:string,index:number)=>setDetail({slug,index})
 const summary=(slug:string)=><><p>{find(slug).parts[0]}</p><a className="line" href={'/#'+slug}>Review & sources ↗</a></>
 // Round before ranking so equal displayed scores receive the same position.
 const rows=topics.map(t=>{
  const row=data?.rows.find(r=>r.slug===t.slug)
  const sample=examples[t.slug][0]
  const number=view===3?points(metric<0?mean(sample):sample[metric]):!row?0:view===0?row.share:view===1?row.winRate:metric<0?row.total:row.scores[metric]
  const count=!row?0:view===0?row.votes:view===1?row.games:metric<0?row.cards:row.counts[metric]
  return {...t,score:Math.round(number*10)/10,count,active:view===3||count>0}
 }).sort((x,y)=>Number(y.active)-Number(x.active)||y.score-x.score||y.count-x.count||x.name.localeCompare(y.name))
 return <>
 <div className="row account">{data?.name?<><b>Signed in as {data.name}</b><button disabled={busy} onClick={()=>{const f=new FormData();f.set('mode','logout');authenticate(f)}}>Sign out</button></>:<><button onClick={()=>signIn()}>Sign in</button><button onClick={()=>signIn(true)}>Create account</button></>}</div>
 <div className="views">{views.map((v,i)=><button key={v} disabled={busy} aria-pressed={view===i} onClick={()=>{setView(i);setNote('');setMetric(-1)}}>{v}</button>)}</div>
 {view>=2&&<Comparison pinned={pinned} setPinned={setPinned} explain={explain} data={data} community={view===2} inspect={(slug,community)=>{select(slug);setView(community?2:3);setMetric(-1);requestAnimationFrame(()=>panel.current?.scrollIntoView())}}/>}
 <section id="scorecard" ref={panel} className="ballot"><small>{view===3?'Illustration only · No votes':views[view]}</small><p>{descriptions[view]}</p>
 <div className={view===1?'duel':''}><div><label>{view===1?'Model A':'Model'}<select value={a} disabled={busy} onChange={e=>select(e.target.value)}>{options()}</select></label>
 {view!==2&&summary(a)}
 {view===1&&<button className="solid" disabled={busy} onClick={()=>cast(a)}>Choose A</button>}</div>
 {view===1&&<div><label>Model B<select disabled={busy} value={b} onChange={e=>{setB(e.target.value);setNote('')}}>{options(a)}</select></label>{summary(b)}
 <button className="solid" disabled={busy} onClick={()=>cast(b)}>Choose B</button></div>}</div>
 {view===0&&<><button className="solid" disabled={busy} onClick={()=>cast()}>Vote for this model</button>{data?.mine.favorite&&<p>Your favorite · {find(data.mine.favorite).name}</p>}</>}
 {view===1&&<><div className="row"><button disabled={busy} onClick={()=>cast('tie')}>Vote tie</button><button disabled={busy} onClick={nextPair}>Next pair →</button></div>{choice&&<p>Your vote · {choice==='tie'?'Tie':find(choice).name}</p>}</>}
 {view>=2&&metrics.map(([key,question],i)=><fieldset key={key}><legend>{key}</legend><div className="row"><span>{question}</span>
 {view===3?<button className="reason" aria-haspopup="dialog" onClick={()=>explain(a,i)}>{examples[a][0][i]} / 5</button>:<div className="scale">{[1,2,3,4,5].map(n=><button key={n} disabled={busy} aria-label={key+' '+n} aria-pressed={values[i]===n} onClick={()=>setValues(values.map((v,j)=>i===j?n:v))}>{n}</button>)}</div>}</div></fieldset>)}
 {view===2&&<button disabled={busy||values.includes(0)} className="solid" onClick={()=>cast()}>{values.includes(0)?'Rate all eleven criteria':'Submit score · '+points(mean(values)).toFixed(1)+' / 100'}</button>}
 {view===3&&<p><button className="reason" aria-haspopup="dialog" onClick={()=>explain(a,-1)}>{points(mean(examples[a][0])).toFixed(1)} / 100</button> · {examples[a][1]}</p>}
 {view>=2&&<p><a className="line" href="#compare">Back to comparison ↑</a></p>}
 <div role="status">{busy?'Saving…':note}</div></section>
 <div className="row resultsTitle"><h2>{view===3?'Illustrative ranking':'Community ranking'}</h2><button disabled={busy} onClick={()=>{setNote('');refresh()}}>Refresh ↻</button></div>
 {view>=2&&<label>Rank by<select value={metric} onChange={e=>setMetric(Number(e.target.value))}><option value="-1">Overall score</option>{metrics.map(([m],i)=><option key={m} value={i}>{m}</option>)}</select></label>}
 <p>{view===3?'AI illustration only. Select a name to inspect its scorecard.':!data?'Loading results…':!rows.some(r=>r.active)?'No votes in this category yet. Unranked models appear alphabetically.':'Small samples can change quickly. Models without votes in this category are unranked.'}</p>
 <table><thead><tr><th>Rank</th><th>Model</th><th>{view<2?'Share / %':'Score / 100'}</th>{view!==3&&<th>{['Votes','Matches','Ratings'][view]}</th>}</tr></thead>
 <tbody>{rows.map(r=><tr key={r.slug} style={r.slug===pinned?benchmark:undefined}><td>{r.active?rows.findIndex(o=>o.score===r.score)+1:'—'}</td><td><button disabled={busy} onClick={()=>{select(r.slug);panel.current?.scrollIntoView()}}>{r.name}</button></td><td>{!r.active?'—':<button className="reason" aria-haspopup="dialog" onClick={()=>explain(r.slug,metric)}>{r.score.toFixed(1)}</button>}</td>{view!==3&&<td>{r.count}</td>}</tr>)}</tbody></table>
 {detail&&<ScoreDetail {...detail} view={view} data={data} show={explain} dismiss={()=>setDetail(null)}/>}
 <dialog ref={dialog} aria-labelledby="access" onCancel={e=>{if(busy)e.preventDefault()}}>
 <button className="close" aria-label="Close" disabled={busy} onClick={()=>dialog.current?.close()}>×</button>
 <h3 id="access">{create?'Create account':'Sign in'}</h3>
 <form key={String(create)} onSubmit={e=>{e.preventDefault();authenticate(new FormData(e.currentTarget))}}>
 <input type="hidden" name="mode" value={create?'create':'login'}/>
 <label>Username<input required name="name" minLength={3} maxLength={28} autoComplete="username" pattern="[A-Za-z0-9_\-]{3,28}"/></label>
 <label>Password<input required name="password" type="password" minLength={15} maxLength={128} autoComplete={create?'new-password':'current-password'}/></label>
 <p>Use 3–28 letters, numbers, underscores or hyphens and a unique password of 15–128 characters. Save both. There’s no email recovery.</p>
 {create&&<p>Ballots are stored privately. Only totals appear publicly. A cookie keeps you signed in for seven days or until your next sign-in.</p>}
 {error&&<p role="alert">{error}</p>}
 <button className="solid" disabled={busy}>{create?'Create account':'Sign in'}</button></form>
 <button disabled={busy} onClick={()=>{setCreate(!create);setError('')}}>{create?'Already registered? Sign in':'Create account'}</button></dialog>
 </>
}

// Compare like sources only. Unrated community cells must never appear as zeroes.
function Comparison({pinned,setPinned,data,community,inspect,explain}:{pinned:string,setPinned:(slug:string)=>void,explain:(slug:string,index:number)=>void,data:State|null,community:boolean,inspect:(slug:string,community:boolean)=>void}){

 // Measure wrapped headings so the benchmark sits flush below them at any zoom.
 const header=useRef<HTMLTableSectionElement>(null)
 const [offset,setOffset]=useState(0)
 useEffect(()=>{
  const node=header.current
  if(!node)return
  const measure=()=>setOffset(node.getBoundingClientRect().height)
  const observer=new ResizeObserver(measure)
  measure()
  observer.observe(node)
  return ()=>observer.disconnect()
 },[])
 const [column,setColumn]=useState(1)
 const [ascending,setAscending]=useState(false)
 const headings=['Model','Overall',...metrics.map(([label])=>label)]
 const entries=topics.map(({slug,name})=>{
  const row=data?.rows.find(r=>r.slug===slug)
  const sample=examples[slug][0]
  const values=community?metrics.map((_,i)=>row?.counts[i]?row.scores[i]:null):sample.map(points)
  const overall=community?(row?.cards?row.total:null):points(mean(sample))
  return {slug,name,cells:[overall,...values].map(v=>v===null?null:Math.round(v*10)/10)}
 }).sort((a,b)=>{
  // The reference row is independent of the selected sort and vote count.
  const priority=Number(b.slug===pinned)-Number(a.slug===pinned)
  if(priority)return priority
  const direction=ascending?1:-1
  const names=a.name.localeCompare(b.name,'en')
  if(!column)return names*direction
  const x=a.cells[column-1],y=b.cells[column-1]
  if(x===null||y===null)return x===y?names:x===null?1:-1
  return (x-y)*direction||names
 })
 // Compare the displayed values within this view. Never treat an absent vote as zero.
 const reference=entries.find(entry=>entry.slug===pinned)?.cells
 const pinnedName=find(pinned).name
 const higher={backgroundColor:'#cdeed9',color:'#06532f'}
 const lower={backgroundColor:'#fbd5d2',color:'#86221e'}
 const equal={backgroundColor:'#efeee8',color:'#393934'}
 return <section id="compare">
  <div className="row"><h2>Compare {entries.length} models after AI displacement</h2>
  <a className="line" href="#scorecard">{community?"Rate a model ↓":"View a scorecard ↓"}</a></div>
  <p>{community?(!data?'Loading ratings…':'Only ratings submitted for this scenario count. A dash means nobody has rated that criterion yet.'):'Illustrative AI judgments about post-scarcity outcomes, separate from community votes.'} Scores run from 0 to 100. Overall is the equally weighted mean of available metrics.</p>
  <details><summary>How the {metrics.length} metrics work</summary><p>Ratings of 1 through 5 correspond to 0, 25, 50, 75 and 100 points. Use 1 if a model fails the test after wage loss, 3 if it works only under additional conditions and 5 if it holds up broadly. For cross-border flows, score openness directly. Earlier general votes are stored separately.</p>{metrics.map(([label,q])=><p key={label}><b>{label}</b> · {q}</p>)}</details>
  <label style={{display:'block',maxWidth:480}}>Pin a model for comparison
   <select value={pinned} onChange={e=>setPinned(e.target.value)}>
    {[...topics].sort((a,b)=>a.name.localeCompare(b.name,'en')).map(t=><option key={t.slug} value={t.slug}>{t.name}</option>)}
   </select>
  </label>
  <p>Sort the other models by any heading. Select it again to reverse. Select a score to see why it earned that rating, or a model to open its scorecard.</p>
  <p style={{display:'flex',alignItems:'center',flexWrap:'wrap',gap:8,fontSize:14}}>
   <strong>Compared with {pinnedName}</strong>
   {[{style:higher,label:'↑ Higher'},{style:lower,label:'↓ Lower'},{style:equal,label:'= Same'}].map(({style,label})=><span key={label} style={{...style,padding:'4px 10px',borderRadius:4}}>{label}</span>)}
   {community&&<span>Unshaded when either score is missing.</span>}
  </p>
  <div className="sheet" role="region" aria-label="Scrollable model comparison" tabIndex={0}>
   <table aria-label={community?'Community ratings':'Illustrative AI scores'}><thead ref={header}><tr>{headings.map((h,i)=><th key={h} scope="col" aria-sort={column===i?(ascending?'ascending':'descending'):undefined}>
    <button title={metrics[i-2]?.[1]} onClick={()=>{setAscending(column===i?!ascending:i===0);setColumn(i)}}>{h} <span aria-hidden="true">{column===i?(ascending?'↑':'↓'):'↕'}</span></button>
   </th>)}</tr></thead>
   <tbody>{entries.map(({slug,name,cells})=><tr key={slug} style={slug===pinned?{...benchmark,position:'sticky',top:offset,zIndex:2}:undefined}><th scope="row" style={slug===pinned?benchmark:undefined}><button onClick={()=>inspect(slug,community)}>{name}</button></th>{cells.map((v,i)=>{
    const base=reference?.[i]
    const comparable=slug!==pinned&&base!=null&&v!=null
    const tone=!comparable?undefined:v>base?higher:v<base?lower:equal
    const symbol=tone===higher?'↑':tone===lower?'↓':tone===equal?'=':''
    const comparison=tone===higher?'higher than':tone===lower?'lower than':'equal to'
    const hint=tone?' · '+comparison+' '+pinnedName+' ('+base+')':''
    return <td key={i} style={tone}>{v===null?'—':
     <button className="reason" aria-haspopup="dialog" aria-label={name+' · '+headings[i+1]+' · '+v+' out of 100'+hint} onClick={()=>explain(slug,i-1)}>
      {symbol&&<span aria-hidden="true">{symbol} </span>}{v.toFixed(i===0||v%1?1:0)}
     </button>}
    </td>
   })}</tr>)}</tbody></table>
  </div>
 </section>
}

// Explain calculated votes without inferring individual voters’ motives.
function ScoreDetail({slug,index,view,data,show,dismiss}:{slug:string,index:number,view:number,data:State|null,show:(slug:string,index:number)=>void,dismiss:()=>void}){
 const box=useRef<HTMLDialogElement>(null)
 const topic=find(slug),row=data?.rows.find(r=>r.slug===slug)
 const illustrative=view===3,overall=index<0
 const [sample,summary]=examples[slug]
 const values=illustrative?sample.map(points):metrics.map((_,i)=>row?.counts[i]?row.scores[i]:null)
 const available=values.filter((v):v is number=>v!==null)
 const total=available.length?mean(available):0
 const score=view===0?row?.share:view===1?row?.winRate:overall?total:values[index]
 const title=view<2?views[view]:overall?'Overall':metrics[index][0]
 const count=row?.counts[index]??0
 // Keep focus in the modal as a reader moves between metrics. Escape restores the trigger.
 useEffect(()=>{
  const node=box.current
  if(!node)return
  if(!node.open)node.showModal()
  node.scrollTop=0
  node.querySelector('button')?.focus({preventScroll:true})
 },[index])
 return <dialog ref={box} className="why" aria-labelledby="score-title" onClose={dismiss}>
  <button className="close" aria-label="Close explanation" onClick={()=>box.current?.close()}>×</button>
  <small>{illustrative?'AI illustration':'Community votes'} · Post Scarcity Economy</small>
  <h3 id="score-title">{topic.name}</h3>
  <p className="whyValue"><strong>{title}</strong> <b>{score?.toFixed(1)}{view<2?'%':' / 100'}</b></p>
  {view===0?<p>{row?.votes} of {data?.favorites} voters chose this model as their favorite after AI displacement. Each account gets one choice.</p>:view===1?<p>{row?.wins} wins and {row?.ties} ties across {row?.games} comparisons. Each win earns one point and each tie earns half. The percentage is points divided by comparisons.</p>:overall?<>
   {illustrative&&<p>{summary}</p>}
   <p>Each rated metric carries equal weight. The overall score is the sum of {available.length} metric scores divided by {available.length}, rounded to one decimal place.</p>
   {metrics.map(([label],i)=>values[i]!==null&&<button className="breakdown" key={label} onClick={()=>show(slug,i)}>{label}<b>{values[i]?.toFixed(1)} ↗</b></button>)}
  </>:<>
   <p><strong>{metrics[index][1]}</strong></p>
   {illustrative?<><p>{reasons[slug][title]}</p><p>We assigned {sample[index]} out of 5. The scale starts at 0 points for a rating of 1 and adds 25 points per step.</p></>:<p>{count} {count===1?'person rated':'people rated'} this metric. The average rating was {((score??0)/25+1).toFixed(2)} out of 5. We subtract 1 and multiply by 25 before rounding. Voters did not submit written reasons.</p>}
   <button onClick={()=>show(slug,-1)}>See overall calculation →</button>
  </>}
  <h4>Model references</h4>
  <p>These sources describe the model or its context. The score reflects {illustrative?'an AI assessment of prolonged wage loss':'community choices about prolonged wage loss'}.</p>
  {topic.refs.map(([label,url,note])=><p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a><br/>{note}</p>)}
  <a className="line" href={'/#'+slug}>Read the full model review →</a>
 </dialog>
}
