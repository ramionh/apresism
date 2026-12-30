'use server'
import {get,put} from '@vercel/blob'
import {headers,cookies} from 'next/headers'
import {randomBytes,scrypt,timingSafeEqual,createHash} from 'node:crypto'
import {topics} from '../library'
import {type Ballot,blank,metrics,pairKey,summarize} from './score'

type User={id:string,salt:string,hash:string,token:string,until:number}
type Ledger=Record<string,Ballot>
const session='__Host-americaafterai'
const hash=(v:string)=>createHash('sha256').update(v).digest('hex')
const random=()=>randomBytes(32).toString('hex')
const valid=(s:string)=>/^[a-z0-9_-]{3,28}$/.test(s)
const account=(name:string)=>'accounts/'+hash(name)+'.json'
// Preserve votes/board.json as the general poll. Only new scenario votes belong here.
const scenario='post-scarcity-v1'
const ledger='votes/'+scenario+'.json'
const options={httpOnly:true,secure:true,sameSite:'lax' as const,path:'/'}
// Keep account material and individual ballots in separate, server-only private files.
async function read<T>(path:string){
 const r=await get(path,{access:'private',useCache:false})
 if(!r)return {value:null,etag:''}
 if(r.statusCode!==200)throw Error('Storage unavailable')
 return {value:await new Response(r.stream).json() as T,etag:r.blob.etag}
}
async function save(path:string,value:unknown,etag:string){
 await put(path,JSON.stringify(value),{access:'private',contentType:'application/json',allowOverwrite:Boolean(etag),...(etag?{ifMatch:etag}:{})})
}
async function current(){
 const [name,token]=((await cookies()).get(session)?.value||'').split('.')
 if(!valid(name)||!token)return null
 const data=await read<User>(account(name))
 if(!data.value||data.value.until<=Date.now()||data.value.token!==hash(token))return null
 return {name,id:data.value.id,data}
}
export async function board(){
 const [user,db]=await Promise.all([current(),read<Ledger>(ledger)])
 return {name:user?.name||'',mine:user?db.value?.[user.id]||blank:blank,...summarize(Object.values(db.value||{}))}
}
// Only keep the current time window and a digest of the connecting address.
async function permit(create:boolean){
 const ip=(await headers()).get('x-forwarded-for')?.split(',')[0]||'unknown'
 const path='login-limits/'+hash(ip)+'.json'
 const {value,etag}=await read<{start:number,count:number,created:number}>(path)
 const stat=value&&Date.now()-value.start<900000?value:{start:Date.now(),count:0,created:0}
 if(++stat.count>20||(create&&++stat.created>3))return false
 await save(path,stat,etag)
 return true
}
export async function login(form:FormData){
 const jar=await cookies(),mode=form.get('mode')
 if(mode==='logout'){
  const user=await current()
  if(user)await save(account(user.name),{...user.data.value,token:'',until:0},user.data.etag)
  jar.set(session,'',{...options,maxAge:0})
  return ''
 }
 const name=String(form.get('name')||'').trim().toLowerCase(),pw=String(form.get('password')||'')
 if(!valid(name)||pw.length<15||pw.length>128||!pw.trim())return 'Check the username and password requirements.'
 const create=mode==='create'
 if(!await permit(create))return 'Too many attempts. Try again in 15 minutes.'
 const path=account(name),{value,etag}=await read<User>(path)
 if(create&&value)return 'Username unavailable. Sign in or choose another.'
 const salt=value?.salt||random()
 // Use the platform password KDF with a fresh salt and constant-time verification.
 const key=await new Promise<Buffer>((resolve,reject)=>scrypt(pw,salt,64,{N:131072,r:8,p:1,maxmem:192*1024*1024},(e,k)=>e?reject(e):resolve(k)))
 if(!create&&(!value||!timingSafeEqual(key,Buffer.from(value.hash,'hex'))))return 'Incorrect username or password.'
 const token=random(),maxAge=7*86400
 await save(path,{id:value?.id||random(),salt,hash:key.toString('hex'),token:hash(token),until:Date.now()+maxAge*1000},etag)
 jar.set(session,name+'.'+token,{...options,maxAge})
 return ''
}
export async function vote(mode:string,a:string,b:string,pick:string,values:number[],version:string){
 // Reject votes from an old page whose questions predate this scenario.
 if(version!==scenario)return 'Reload the page to vote on the post-scarcity scenario.'
 const user=await current()
 if(!user)return 'Sign in to vote.'
 const known=(slug:string)=>topics.some(t=>t.slug===slug)
 if(!known(a))return 'Choose a model.'
 // Use conditional writes so simultaneous ballots do not silently overwrite each other.
 for(let attempt=0;attempt<3;attempt++){
  const {value,etag}=await read<Ledger>(ledger)
  const db=value||{},ballot=db[user.id]??structuredClone(blank)
  if(mode==='favorite')ballot.favorite=a
  else if(mode==='pair'&&known(b)&&b!==a&&[a,b,'tie'].includes(pick))ballot.pairs[pairKey(a,b)]=pick
  else if(mode==='rate'&&Array.isArray(values)&&values.length===metrics.length&&values.every(v=>Number.isInteger(v)&&v>=1&&v<=5))ballot.ratings[a]=values
  else return 'Please complete the ballot.'
  db[user.id]=ballot
  try{await save(ledger,db,etag);return ''}catch(err){if(attempt===2)throw err}
 }
 return 'Please try again.'
}
