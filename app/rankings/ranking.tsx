'use client'
import {useEffect,useState,useRef} from 'react'
import {board,login,vote} from './actions'
import {topics} from '../library'
import {examples,metrics,pairKey,points,mean} from './score'

const views=['Favorites','Head-to-head','Ratings','Illustrative scores']
const descriptions=[
 'Your account gets one favorite. The percentage is its share of all current favorite votes.',
 'Pick the better of two models or call a tie. Each pair counts once per account. A win earns one point and a tie earns half. The score is points divided by matches, as a percentage.',
 'Rate every criterion from 1 (very weak) to 5 (excellent). Each step adds 25 points, from 0 to 100. Overall scores average available criteria equally. Older ballots count only for the six original criteria. A dash means no ratings yet. Re-rating replaces your scorecard.',
 'These are illustrative judgments by AI, separate from all community votes. Each criterion runs from 1 to 5 and each step adds 25 points from 0 to 100. All eight criteria have equal weight. For openness, 1 means tightly restricted, 3 means mixed or unspecified and 5 means broadly open. Select a model below to see the reasoning.'
]
type State=Awaited<ReturnType<typeof board>>
const find=(slug:string)=>topics.find(t=>t.slug===slug)!
// Leave new criteria unanswered when loading an earlier scorecard.
const empty=(saved?:number[])=>metrics.map((_,i)=>saved?.[i]??0)
export default function Ranking(){
 const [data,setData]=useState<State|null>(null),[view,setView]=useState(0),[metric,setMetric]=useState(-1)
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
   const message=await vote(['favorite','pair','rate'][view],a,b,pick,values)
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
 <section ref={panel} className="ballot"><small>{view===3?'Illustration only · No votes':views[view]}</small><p>{descriptions[view]}</p>
 <div className={view===1?'duel':''}><div><label>{view===1?'Model A':'Model'}<select value={a} disabled={busy} onChange={e=>select(e.target.value)}>{options()}</select></label>
 {view!==2&&summary(a)}
 {view===1&&<button className="solid" disabled={busy} onClick={()=>cast(a)}>Choose A</button>}</div>
 {view===1&&<div><label>Model B<select disabled={busy} value={b} onChange={e=>{setB(e.target.value);setNote('')}}>{options(a)}</select></label>{summary(b)}
 <button className="solid" disabled={busy} onClick={()=>cast(b)}>Choose B</button></div>}</div>
 {view===0&&<><button className="solid" disabled={busy} onClick={()=>cast()}>Vote for this model</button>{data?.mine.favorite&&<p>Your favorite · {find(data.mine.favorite).name}</p>}</>}
 {view===1&&<><div className="row"><button disabled={busy} onClick={()=>cast('tie')}>Vote tie</button><button disabled={busy} onClick={nextPair}>Next pair →</button></div>{choice&&<p>Your vote · {choice==='tie'?'Tie':find(choice).name}</p>}</>}
 {view>=2&&metrics.map(([key,question],i)=><fieldset key={key}><legend>{key}</legend><div className="row"><span>{question}</span>
 {view===3?<b>{examples[a][0][i]} / 5</b>:<div className="scale">{[1,2,3,4,5].map(n=><button key={n} disabled={busy} aria-label={key+' '+n} aria-pressed={values[i]===n} onClick={()=>setValues(values.map((v,j)=>i===j?n:v))}>{n}</button>)}</div>}</div></fieldset>)}
 {view===2&&<button disabled={busy||values.includes(0)} className="solid" onClick={()=>cast()}>{values.includes(0)?'Rate all eight criteria':'Submit score · '+points(mean(values)).toFixed(1)+' / 100'}</button>}
 {view===3&&<p><b>{points(mean(examples[a][0])).toFixed(1)} / 100</b> · {examples[a][1]}</p>}
 <div role="status">{busy?'Saving…':note}</div></section>
 <div className="row resultsTitle"><h2>{view===3?'Illustrative ranking':'Community ranking'}</h2><button disabled={busy} onClick={()=>{setNote('');refresh()}}>Refresh ↻</button></div>
 {view>=2&&<label>Rank by<select value={metric} onChange={e=>setMetric(Number(e.target.value))}><option value="-1">Overall score</option>{metrics.map(([m],i)=><option key={m} value={i}>{m}</option>)}</select></label>}
 <p>{view===3?'AI illustration only. Select a name to inspect its scorecard.':!data?'Loading results…':!rows.some(r=>r.active)?'No votes in this category yet. Unranked models appear alphabetically.':'Small samples can change quickly. Models without votes in this category are unranked.'}</p>
 <table><thead><tr><th>Rank</th><th>Model</th><th>{view<2?'Share / %':'Score / 100'}</th>{view!==3&&<th>{['Votes','Matches','Ratings'][view]}</th>}</tr></thead>
 <tbody>{rows.map(r=><tr key={r.slug}><td>{r.active?rows.findIndex(o=>o.score===r.score)+1:'—'}</td><td><button disabled={busy} onClick={()=>{select(r.slug);panel.current?.scrollIntoView()}}>{r.name}</button></td><td>{r.active?r.score.toFixed(1):'—'}</td>{view!==3&&<td>{r.count}</td>}</tr>)}</tbody></table>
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
