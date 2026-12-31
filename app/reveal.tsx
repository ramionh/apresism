'use client'
import {useEffect} from 'react'
// Open the cited review automatically when coming from a thread or a ballot.
export function Reveal(){
 useEffect(()=>{
  function show(event?:Event){
   const el=document.getElementById(location.hash.slice(1))
   if(el instanceof HTMLDetailsElement){el.open=true;el.scrollIntoView();if(event)el.querySelector('summary')?.focus({preventScroll:true})}
  }
  show();window.addEventListener('hashchange',show)
  return ()=>window.removeEventListener('hashchange',show)
 },[])
 return null
}
