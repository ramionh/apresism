'use client'
import {useRef,useState} from 'react'
import {submitProposal} from './submit'

// The native dialog manages keyboard focus, Escape and return to the trigger.
export function Proposal(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [sent,setSent]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('')
 return <>
 <button type="button" className="solid" onClick={()=>dialog.current?.showModal()}>Propose a model <span aria-hidden="true">+</span></button>
 <dialog ref={dialog} aria-labelledby="proposal-title" onClose={()=>{setSent(false);setError('')}} onCancel={e=>{if(busy)e.preventDefault()}}>
 <button className="close" aria-label="Close form" disabled={busy} onClick={()=>dialog.current?.close()}>×</button>
 <small><i/> Open forum</small>
 <h3 id="proposal-title">{sent?'Proposal received':'Propose a model'}</h3>
 {sent?<div role="status"><p>Thank you. Your proposal has been saved privately for the America After AI team to review.</p><button className="solid" onClick={()=>dialog.current?.close()}>Done</button></div>:
 <form onSubmit={async e=>{
   e.preventDefault()
   if(busy)return
   const form=e.currentTarget
   setBusy(true);setError('')
   try{
    const message=await submitProposal(new FormData(form))
    if(message)setError(message)
    else{form.reset();setSent(true);dialog.current?.scrollTo(0,0)}
   }catch{setError('We couldn’t confirm receipt. Check your connection. Your draft is still here.')}
   finally{setBusy(false)}
 }}>
 <p>Share your idea privately with America After AI. We won’t publish your submission or contact details.</p>
 <label>Model name<input name="title" required maxLength={120} placeholder="Give your idea a title"/></label>
 <label>How would it work?<textarea name="idea" required maxLength={4000} rows={4} placeholder="What would change? Who would make decisions and who would benefit?"/></label>
 <label>Trade-offs <span>(optional)</span><textarea name="tradeoffs" maxLength={2000} rows={2} placeholder="What could go wrong? How could we test the idea?"/></label>
 <label>References <span>(optional)</span><textarea name="sources" maxLength={2000} rows={2} placeholder="Cite your sources. Include links or titles, authors and years, one per line."/></label>
 <label>Email for follow-up <span>(optional)</span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.org"/></label>
 <input hidden name="website" tabIndex={-1} autoComplete="off"/>
 {error&&<p role="alert">{error}</p>}
 <button className="solid" disabled={busy}>{busy?'Submitting…':'Submit proposal →'}</button>
 </form>}
 </dialog></>
}
