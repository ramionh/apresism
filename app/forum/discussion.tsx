'use client'
import {useEffect,useState,useRef} from 'react'
import {change,loadThread} from './actions'
type Post=Awaited<ReturnType<typeof loadThread>>[number]
// Public comments and their optional citations are rendered as plain text.
export default function Discussion({slug}:{slug:string}){
 const [posts,setPosts]=useState<Post[]|null>(null),[reply,setReply]=useState<Post|null>(null)
 const [busy,setBusy]=useState(false),[note,setNote]=useState('')
 const form=useRef<HTMLFormElement>(null)
 async function refresh(){
  setBusy(true);setNote('')
  try{setPosts(await loadThread(slug))}
  catch{setNote('Comments could not be loaded, so publishing is paused. Select Refresh to try again.')}
  finally{setBusy(false)}
 }
 useEffect(()=>{void refresh()},[slug])
 async function act(mode:string,id=''){
  if(busy||!form.current)return
  if(mode==='remove'&&!window.confirm('Remove your public comment? Replies will remain.'))return
  const data=new FormData(form.current)
  data.set('mode',mode);data.set('id',id);data.set('parent',reply?.id||'')
  setBusy(true);setNote('')
  try{
   const result=await change(slug,data)
   if(result.posts){
    setPosts(result.posts)
    if(mode==='post'){form.current?.reset();setReply(null)}
    setNote(mode==='post'?'Comment published.':mode==='report'?'Reported for review.':'Comment removed.')
   }else setNote(result.error)
  }catch{setNote('Could not confirm the update. Refresh the discussion before trying again.')}
  finally{setBusy(false)}
 }
 return <section className="conversation">
 <div className="row"><h2>Discussion {posts&&'('+posts.filter(p=>!p.removed).length+')'}</h2><button disabled={busy} onClick={refresh}>Refresh ↻</button></div>
 <form ref={form} onSubmit={e=>{e.preventDefault();void act('post')}}>
 <p>Comments are public. Use a nickname, leave out contact details and challenge ideas respectfully. Names are unverified. This browser remembers your right to remove your posts.</p>
 {reply&&<div className="reply">Replying to {reply.author} <button type="button" onClick={()=>setReply(null)}>Cancel reply</button></div>}
 <label>Display name (optional)<input name="author" placeholder="Guest" maxLength={36}/></label>
 <label>Your comment<textarea name="body" required rows={4} maxLength={1800} placeholder="What would you keep, change or test?"/></label>
 <label>Source (optional)<input name="source" maxLength={320} placeholder="Book, paper or URL"/></label>
 <input hidden name="website" autoComplete="off"/>
 <button className="solid" disabled={busy||!posts}>{reply?'Publish reply':'Publish comment'} →</button>
 </form>
 <p role="status">{note||(!posts?'Loading discussion…':!posts.some(p=>!p.removed)?'No comments yet. Start the conversation.':'')}</p>
 {posts?.slice().reverse().map(p=>{
  const parent=posts.find(other=>other.id===p.parent)
  if(p.removed&&!posts.some(q=>!q.removed&&q.parent===p.id))return null
  return <article key={p.id} id={p.id}>
   {p.removed?'Comment removed':<>
   <div className="row"><b>{p.author}{p.mine?' (you)':''}</b><time>{new Date(p.time).toLocaleString()}</time></div>
   {parent&&<a className="reply" href={'#'+parent.id}>↳ {parent.removed?'Removed comment':parent.author+' · '+parent.body.slice(0,90)}</a>}
   <p>{p.body}</p>{p.source&&<p className="source">Source · {p.source}</p>}
   <div className="row"><button disabled={busy} onClick={()=>{setReply(p);form.current?.querySelector('textarea')?.focus()}}>Reply</button>
   <button disabled={busy} onClick={()=>act(p.mine?'remove':'report',p.id)}>{p.mine?'Remove':'Report'}</button></div></>}
  </article>
 })}
 </section>
}
