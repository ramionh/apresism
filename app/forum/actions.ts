'use server'
import {get,put} from '@vercel/blob'
import {cookies} from 'next/headers'
import {topics} from '../library'

type Entry={id:string,author:string,body:string,source:string,parent:string,time:number,owner:string,removed:boolean}
// Resolve every storage key from a known topic. Private proposal files are never queried.
async function read(slug:string){
 if(!topics.some(t=>t.slug===slug))throw Error('Unknown discussion')
 const path='forum/'+slug+'.json'
 const file=await get(path,{access:'private',useCache:false})
 if(!file)return {path,rows:[] as Entry[],etag:''}
 if(file.statusCode!==200)throw Error('Read failed')
 const rows:Entry[]=await new Response(file.stream).json()
 return {path,rows,etag:file.blob.etag}
}
function display(rows:Entry[],owner?:string){
 // Only return public fields. A browser-only cookie controls withdrawal of a guest post.
 return rows.map(({owner:key,...entry})=>({...entry,mine:key===owner}))
}
export async function loadThread(slug:string){
 return display((await read(slug)).rows,(await cookies()).get('forum-guest')?.value)
}
export async function change(slug:string,form:FormData){
 const field=(key:string)=>String(form.get(key)||'').trim()
 const mode=field('mode'),id=field('id'),parent=field('parent')
 const author=field('author')||'Guest',body=field('body'),source=field('source')
 const jar=await cookies()
 let owner=jar.get('forum-guest')?.value
 if(!owner){
  owner=crypto.randomUUID()
  jar.set('forum-guest',owner,{httpOnly:true,sameSite:'lax',secure:true,path:'/',maxAge:31536000})
 }
 const fail=(error:string)=>({error,posts:null})
 if(field('website'))return fail('Please try again.')
 if(mode==='post'&&(!body||body.length>1800||author.length>36||source.length>320||/^(america[\s_-]*after[\s_-]*ai|admin|moderator|staff)/i.test(author)))return fail('Please check your comment and choose a non-staff display name.')
 // A competing write must never silently replace another reader’s contribution.
 for(let attempt=0;attempt<3;attempt++){
  const {path,rows,etag}=await read(slug)
  const target=rows.find(p=>p.id===id)
  if(mode==='report'&&target&&!target.removed){
   await put('forum-reports/'+slug+'/'+target.id+'.json',JSON.stringify({slug,id,time:Date.now()}),{access:'private',allowOverwrite:true})
   return {posts:display(rows,owner),error:''}
  }else if(mode==='remove'&&target&&target.owner===owner){
   Object.assign(target,{removed:true,body:'',author:'',source:''})
  }else if(mode==='post'){
   if(parent&&!rows.some(p=>p.id===parent&&!p.removed))return fail('That comment is unavailable. Cancel your reply to post separately.')
   if(rows.some(p=>p.owner===owner&&Date.now()-p.time<15000))return fail('Please wait 15 seconds between comments.')
   if(rows.some(p=>!p.removed&&p.body===body&&p.parent===parent))return fail('That comment is already in the discussion.')
   rows.push({id:crypto.randomUUID(),author,body,source,time:Date.now(),owner,parent,removed:false})
  }else return fail('This action is unavailable.')
  try{
   await put(path,JSON.stringify(rows),{access:'private',contentType:'application/json',allowOverwrite:!!etag,...(etag?{ifMatch:etag}:{})})
   return {posts:display(rows,owner),error:''}
  }catch(err){if(attempt===2)throw err}
 }
 return fail('Please refresh and try again.')
}
