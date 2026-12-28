import {topics} from '../library'
// A higher score always means a more desirable result.
export const metrics=[
 ['Viability','Could a government or community fund and implement it within ten years?'],
 ['Fairness','Do people with the fewest resources share in the gains?'],
 ['Resilience','Can access survive recessions, shortages and job displacement?'],
 ['Democratic voice','Can affected people change decisions or challenge abuses?'],
 ['Sustainability','Can it meet needs within ecological limits?'],
 ['Scalability','Can it work beyond a pilot, across regions and populations?'],
 ['Free flow of goods','How easily can goods cross borders? Consider tariffs, quotas, bans and customs delays.'],
 ['Free flow of capital','Can people and firms invest across borders, convert currency and bring earnings home?'],
 // Append only so previously saved ratings keep their meaning.
 ['Social justice','Can groups facing discrimination remove barriers and obtain remedies for unfair treatment?'],
 ['Equality','How narrow are the gaps in income, wealth and access to essential services?'],
 ['Egalitarianism','Can people participate as equals without owners, officials or inherited status dominating them?']
]
// Illustrative judgments only. Never insert these values into the voting ledger.
export const examples:Record<string,[number[],string]>={
 'star-trek':[[1,5,3,3,3,3],"Broad access scores well, but near-universal material abundance is a demanding assumption."],
 'atlas-shrugged':[[3,2,2,2,2,3],"Markets already operate at scale. The enclave offers little assurance for people who cannot earn."],
 'anarres':[[2,4,3,4,4,2],"Shared duties suit a small community. Informal pressure makes consent difficult to protect."],
 'looking-backward':[[2,4,2,1,2,4],"A standard entitlement is easy to replicate. Occupational choice and decentralized feedback are weak."],
 'news-from-nowhere':[[2,3,2,4,4,2],"Repair and voluntary work fit local projects better than dependable round-the-clock services."],
 'whuffie':[[3,1,1,2,2,4],"Digital scores are easy to distribute and hard to challenge when group opinion turns."],
 'job-guarantee':[[4,4,5,3,3,4],"The program expands during downturns, but meaningful placements require local capacity."],
 'land-value':[[4,4,4,3,3,4],"Existing tax systems offer a path to adoption. Valuation and deferral rules shape fairness."],
 'community-wealth':[[4,4,4,4,3,3],"Institutions already buy these services. Replication depends on capable local suppliers."],
 'wellbeing-budget':[[5,4,3,3,4,4],"A national implementation exists. The quality of public participation depends on who sets priorities."],
 'degrowth':[[2,4,3,3,5,3],"Ecological targets are explicit. Coordinating jobs, tax revenue and social protection is difficult."],
 'parecon':[[2,4,3,5,3,2],"Power sharing is built into the design. Extensive coordination is harder across complex supply chains."],
 'basic-income':[[3,4,4,2,2,5],'Payment systems can reach millions. Cash alone changes little about control of production or emissions.'],
 'basic-services':[[4,5,4,3,3,4],'Public provision protects access to essentials, but service capacity varies locally.'],
 'wealth-funds':[[3,4,3,3,3,5],'Dividends scale well. Initial capital and volatile returns limit near-term feasibility.'],
 'cooperatives':[[4,3,3,5,3,3],'Members vote directly. Displaced workers and nonmembers may have no say.'],
 'knowledge-commons':[[5,4,3,4,3,5],'Open materials travel cheaply. Computing costs and maintenance remain barriers.'],
 'participatory-planning':[[4,4,3,5,3,2],'Residents can set local priorities. Large-scale coordination and participation take time.'],
 'zero-marginal-cost':[[3,4,3,4,4,4],'Shared generation can reduce waste, but grids and storage still need financing.'],
 'postcapitalism':[[2,4,3,4,3,4],'Information sharing scales well. Replacing platform incentives across an economy is harder.'],
 'doughnut-economics':[[4,4,4,3,5,3],'Cities can adopt ecological and social budgets. International enforcement is less clear.'],
 'automated-luxury':[[1,5,2,3,2,3],'Universal abundance is an ambitious goal with demanding material and technical assumptions.'],
 'another-now':[[2,4,3,5,3,3],'Worker voting is clear. Replacing existing financing arrangements would be difficult.'],
 'governing-the-commons':[[4,3,4,5,4,2],'Local users can adjust resource rules. Large and diffuse groups may struggle to coordinate.']
}
export type Ballot={favorite:string,pairs:Record<string,string>,ratings:Record<string,number[]>}
export const blank:Ballot={favorite:'',pairs:{},ratings:{}}
export const pairKey=(a:string,b:string)=>[a,b].sort().join(':')
export const mean=(values:number[])=>values.reduce((a,b)=>a+b,0)/values.length
export const points=(rating:number)=>(rating-1)*25
// Derive all totals from current ballots. A change of mind replaces the earlier choice.
export function summarize(ballots:Ballot[]){
 const favorites=ballots.filter(b=>b.favorite).length
 return {favorites,rows:topics.map(({slug})=>{
  const cards=ballots.flatMap(b=>b.ratings[slug]?[b.ratings[slug]]:[])
  // Older ballots contribute only to the criteria their owners actually scored.
  const columns=metrics.map((_,i)=>cards.flatMap(c=>c[i]?[c[i]]:[]))
  const counts=columns.map(c=>c.length)
  const scores=columns.map(c=>c.length?points(mean(c)):0)
  const matches=ballots.flatMap(b=>Object.entries(b.pairs).filter(([k])=>k.split(':').includes(slug)).map(([,v])=>v))
  const wins=matches.filter(v=>v===slug).length,ties=matches.filter(v=>v==='tie').length
  const votes=ballots.filter(b=>b.favorite===slug).length
  return {slug,votes,share:favorites?votes*100/favorites:0,wins,ties,games:matches.length,
   winRate:matches.length?(wins+ties/2)*100/matches.length:0,cards:cards.length,counts,scores,total:cards.length?mean(scores.filter((_,i)=>counts[i])):0}
 })}
}

// Illustrative rating only. Community votes are stored separately.
examples['half-tax']=[[2,3,2,2,2,4],'An equal dividend could reach citizens nationwide. Replacing pensions and relying on volatile profits make the transition risky.']

// Use a neutral midpoint where a proposal leaves cross-border rules unspecified.
for(const [slug,[ratings]] of Object.entries(examples)){
 const flows:Record<string,number[]>={'atlas-shrugged':[5,5],anarres:[2,1],parecon:[3,1],'another-now':[3,2],'looking-backward':[2,1],'news-from-nowhere':[3,1],'star-trek':[4,1]}
 ratings.push(...(flows[slug]??[3,3]))
}
// Order follows the original eight criteria. These are value judgments, never ballots.
examples['us-capitalism']=[[5,2,3,3,2,5,3,4],"Deep investment markets can fund automation quickly. Workers without assets may capture little of the return."]
examples['democratic-socialism']=[[3,4,4,5,3,4,4,2],"This version allows trade while reserving control of major firms for workers and the public."]
examples['communism']=[[1,5,2,3,3,3,3,1],"Common ownership rules out private equity transfers. Meeting every need depends on ample supply."]
examples['china']=[[5,3,4,2,3,5,4,2],"Export manufacturing operates at scale. Moving financial assets abroad faces tighter controls than selling goods."]
examples['nordic-welfare']=[[5,5,4,4,4,4,4,4],"Bargaining and social insurance can cushion job loss in economies exposed to trade."]
examples['laos']=[[4,2,2,2,2,3,3,2],"Regional trade creates opportunities, but foreign exchange constraints can interrupt payments."]
examples['vietnam']=[[4,3,3,2,3,4,4,3],"Export networks support scale. Foreign factories can remain disconnected from local suppliers."]
examples['cuba']=[[3,3,2,2,3,2,2,1],"Domestic controls and external sanctions jointly constrain trade and investment."]
examples['switzerland']=[[5,4,4,5,4,4,4,5],"Global finance and local voting coexist with substantial protection for agriculture."]
examples['singapore']=[[5,3,4,3,3,3,5,5],"Trade and investment are central. A compact port city is hard to replicate across a large rural economy."]
examples['hong-kong']=[[5,2,3,2,2,3,5,5],"Free-port and capital mobility rules support exchange. External shocks can pass quickly to households."]

// Illustrative judgments on remedies, material gaps and equal standing, respectively.
const social:Record<string,[number,number,number]>={
 'star-trek':[4,5,4],'atlas-shrugged':[2,1,2],anarres:[3,5,4],
 'looking-backward':[3,5,2],'news-from-nowhere':[3,4,5],whuffie:[1,2,1],
 'job-guarantee':[4,3,3],'land-value':[3,3,3],'community-wealth':[4,3,4],
 'wellbeing-budget':[4,3,3],degrowth:[3,4,3],parecon:[4,4,5],
 'basic-income':[3,3,3],'basic-services':[4,4,3],'wealth-funds':[3,3,3],
 cooperatives:[3,3,4],'knowledge-commons':[3,3,4],'participatory-planning':[4,3,4],
 'zero-marginal-cost':[3,3,4],postcapitalism:[3,4,4],'doughnut-economics':[4,4,3],
 'automated-luxury':[3,5,4],'another-now':[4,4,5],'governing-the-commons':[3,3,4],
 'half-tax':[2,3,3],'us-capitalism':[3,2,2],'democratic-socialism':[4,4,5],
 communism:[3,5,5],china:[2,3,2],'nordic-welfare':[4,4,4],laos:[2,2,2],
 vietnam:[2,3,2],cuba:[2,3,2],switzerland:[4,3,4],singapore:[3,3,2],'hong-kong':[2,2,2]
}
for(const [slug,[ratings]] of Object.entries(examples)) ratings.push(...social[slug])
