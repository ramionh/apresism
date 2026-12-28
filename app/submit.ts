'use server'
import { put } from '@vercel/blob'

// Validate on the server even when a visitor bypasses browser validation.
export async function submitProposal(data:FormData){
 const read=(field:string)=>String(data.get(field)??'').trim()
 const sources=read('sources')
 const title=read('title'), idea=read('idea'), tradeoffs=read('tradeoffs'), email=read('email')
 if(sources.length>2000)return 'Please limit references to 2,000 characters.'
 if(read('website') || !title || title.length>120 || !idea || idea.length>4000 || tradeoffs.length>2000)
   return 'Please check the model name and description, then try again.'
 if(email && (email.length>254 || !/^[^@\s]+@[^@\s]+$/.test(email)))
   return 'Check your email address or leave it blank.'
 const now=new Date().toISOString()
 try {
  // Keep identifying details out of filenames, responses and application logs.
  await put('proposals/'+now.slice(0,10)+'/'+crypto.randomUUID()+'.json',
    JSON.stringify({submittedAt:now,title,idea,tradeoffs,sources,email},null,2),
    {access:'private',contentType:'application/json'})
  return ''
 } catch {
  console.error('Proposal storage failed')
  return 'We couldn’t save your proposal. Your draft is still here. Please try again.'
 }
}
