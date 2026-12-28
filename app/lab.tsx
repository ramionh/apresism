'use client'
import {useState} from 'react'
// Hold sales and development costs constant to isolate the effect of pricing power.
export function Lab(){
 const [cost,setCost]=useState(5),[markup,setMarkup]=useState(3)
 const money=(v:number)=>v.toLocaleString('en-US',{style:'currency',currency:'USD'})
 const profit=10000*markup-20000
 return <aside><small>Interactive experiment / 01</small>
 <h3>What happens to profit?</h3>
 <p>A translation service spends $20,000 building its system. It sells 10,000 translations. Adjust the cost of serving one more customer, then change how much the firm can charge above that cost.</p>
 <label>Marginal cost <b>{money(cost)}</b><input type="range" min="0" max="10" step=".1" value={cost} onChange={e=>setCost(+e.target.value)}/></label>
 <label>Markup per translation <b>{money(markup)}</b><input type="range" min="0" max="10" step=".1" value={markup} onChange={e=>setMarkup(+e.target.value)}/></label>
 <div className="results" aria-live="polite"><div>Price<strong>{money(cost+markup)}</strong></div><div>Profit<strong>{money(profit)}</strong></div></div>
 <p>{profit===0?'The firm breaks even.':profit<0?'The markup cannot cover development.':'The firm earns a surplus after development.'} At this volume it needs $2 per sale above marginal cost. Try setting cost to zero, then markup to zero. Only the second change eliminates the contribution to fixed costs.</p>
 <button onClick={()=>{setCost(5);setMarkup(3)}}>Reset experiment ↺</button></aside>
}
