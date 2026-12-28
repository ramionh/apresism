import {topics} from '../library'
// Judge each mechanism after sustained AI displacement. Preserve the established column order.
export const metrics=[
  [
    "Viability",
    "Can the model keep operating as wages and payroll tax receipts fall?"
  ],
  [
    "Fairness",
    "Do households with few assets receive a share of the value AI creates?"
  ],
  [
    "Resilience",
    "If paid work disappears for years, can households still get food, housing and care?"
  ],
  [
    "Democratic voice",
    "Can displaced workers and other residents challenge decisions about automation and allocation?"
  ],
  [
    "Sustainability",
    "Can AI production stay within energy, water and material limits as demand grows?"
  ],
  [
    "Scalability",
    "Can the model serve whole regions when displacement spreads across industries?"
  ],
  [
    "Free flow of goods",
    "Can people obtain goods from automated producers across borders despite tariffs and export restrictions?"
  ],
  [
    "Free flow of capital",
    "Can investment reach new automated producers across borders and can investors move their returns?"
  ],
  [
    "Social justice",
    "Can excluded groups challenge discriminatory AI decisions and recover access to essentials?"
  ],
  [
    "Equality",
    "How narrow are gaps in wealth and living standards between AI owners and people without paid work?"
  ],
  [
    "Egalitarianism",
    "Can people live as equals without depending on the permission of employers, platform owners or officials?"
  ]
]
// Scenario judgments on the 1–5 scale. These never enter the community ledger.
export const examples:Record<string,[number[],string]>={
 "star-trek":[[4,5,4,3,4,4,4,1,4,5,5],"Replicators make everyday goods available without wages. Energy demand and authority over scarce facilities still limit access."],
 "atlas-shrugged":[[3,2,1,2,2,3,5,5,1,1,1],"Owners can automate rapidly, but displaced households without assets have little purchasing power or claim on output."],
 "anarres":[[2,4,4,4,4,2,2,1,4,5,4],"Sharing output keeps access independent of employment. A community short of energy may struggle to procure equipment from outside."],
 "looking-backward":[[3,5,4,1,2,4,2,1,3,5,2],"Equal consumption credits can replace wages if they survive the end of compulsory service. Central control leaves few avenues for appeal."],
 "news-from-nowhere":[[2,4,4,4,4,2,3,1,3,4,5],"Voluntary work and common access fit abundant production. Keeping a power grid staffed during shortages is harder."],
 "whuffie":[[3,1,1,2,2,4,3,3,1,1,1],"Reputation can allocate scarce experiences without cash, but losing social approval can exclude someone even when supply is plentiful."],
 "job-guarantee":[[2,2,3,3,3,2,3,3,4,3,3],"A public paycheck cushions displacement. Its reach falls if machines absorb useful tasks faster than communities can design new jobs."],
 "land-value":[[4,3,3,3,3,4,3,3,3,3,3],"Land rents can support public services when payrolls shrink. A land tax alone misses gains concentrated in AI software."],
 "community-wealth":[[3,4,4,4,3,3,3,3,4,3,4],"Local ownership keeps automation income nearby. Procurement alone offers less protection when local employers stop hiring."],
 "wellbeing-budget":[[3,3,3,3,4,4,3,3,4,3,3],"Tracking access can reveal hardship hidden by rising output. Budget targets still need funding as wage taxes decline."],
 "degrowth":[[3,4,3,3,5,3,3,3,3,4,3],"Material limits can curb the energy cost of abundant AI services. Shorter hours alone cannot support someone with no paid hours."],
 "parecon":[[2,4,4,5,4,3,3,1,4,4,5],"Councils can give displaced residents control over supply. Rewards tied to effort need revision when little human labor remains."],
 "basic-income":[[4,5,4,2,3,5,3,3,3,4,3],"A dividend financed from automated production can replace lost wages. Cash buys less protection where landlords can absorb it through rent."],
 "basic-services":[[4,5,5,3,4,4,3,3,4,4,4],"Direct access to care, transit and housing protects households after job loss. Skilled care and desirable land can still run short."],
 "wealth-funds":[[4,5,4,3,3,5,3,3,3,4,4],"Public stakes in AI firms convert profits into household income. Buying those stakes after ownership concentrates may be expensive."],
 "cooperatives":[[3,3,3,5,3,3,3,3,3,3,4],"Members can trade automation gains for time or dividends. A shrinking workforce leaves more nonmembers outside the payout."],
 "knowledge-commons":[[4,3,3,4,3,5,3,3,3,3,4],"Open designs let displaced workers reuse AI tools. Households still need computing capacity, electricity and physical inputs."],
 "participatory-planning":[[3,3,3,5,3,3,3,3,4,3,4],"Residents can prioritize scarce housing and care as work disappears. Voting on spending alone cannot replace payroll revenue."],
 "zero-marginal-cost":[[3,4,4,4,4,4,3,3,3,4,4],"Shared production can lower household bills as wages fall. Someone must still finance storage and grid maintenance."],
 "postcapitalism":[[3,4,4,4,3,4,3,3,3,4,4],"Information can circulate outside wage contracts. Platform ownership still determines who gets access to expensive computing resources."],
 "doughnut-economics":[[3,4,4,3,5,3,3,3,4,4,3],"A social floor and ecological ceiling address both lost income and rising power use. Their enforcement depends on funding and institutions."],
 "automated-luxury":[[3,5,4,3,2,4,3,3,3,5,4],"Universal provision directly addresses lost paychecks. Extending high consumption to everyone strains energy and materials."],
 "another-now":[[3,4,4,5,3,4,3,2,4,4,5],"Voting shares let workers direct AI profits, but access for people who never enter a firm needs a separate guarantee."],
 "governing-the-commons":[[3,4,3,5,4,2,3,3,3,3,4],"Communities can set rules for shared compute and energy. Local agreements may leave outsiders without access to regional infrastructure."],
 "half-tax":[[3,4,3,2,3,4,3,3,3,3,3],"The dividend draws on profits and consumption as wages recede. Weak spending or delayed gains could shrink payouts just as retirement benefits disappear."],
 "us-capitalism":[[3,2,2,3,2,5,3,4,2,2,2],"Private investment can scale AI output. Without broad ownership or replacement income, many households lose the means to buy it."],
 "democratic-socialism":[[4,4,4,5,3,4,4,2,4,4,5],"Public investment and shared ownership can spread AI returns beyond employees if nonworkers retain voting rights and access."],
 "communism":[[3,5,4,3,3,3,3,1,3,5,5],"Distribution by need removes reliance on wages. The unresolved test is who settles competing claims to scarce homes and care."],
 "china":[[4,3,3,2,3,5,4,2,2,3,2],"Public enterprises could direct automated output toward essentials. Households need ways to challenge allocation decisions as jobs disappear."],
 "nordic-welfare":[[3,5,4,4,4,4,4,4,4,4,4],"Public services cushion lost wages. Preserving them requires shifting revenue toward automated output as employment and bargaining coverage fall."],
 "laos":[[2,2,2,2,2,3,3,2,2,2,2],"Power exports could supply income beyond wages, but foreign debt service may absorb returns before households benefit."],
 "vietnam":[[3,2,2,2,3,4,4,3,2,3,2],"Automated exports can expand while assembly jobs vanish. Foreign ownership may send profits abroad before they replace domestic wages."],
 "cuba":[[2,3,3,2,3,2,2,1,2,3,2],"Public distribution can protect access without wages. Import barriers and foreign exchange shortages can interrupt supplies of replacement parts."],
 "switzerland":[[4,3,3,5,4,4,4,5,4,3,4],"Local voting can shape redistribution, but mobile capital and uneven ownership make replacing lost labor income harder across regions."],
 "singapore":[[4,4,3,3,3,3,5,5,3,3,2],"Public housing and global investment can cushion automation. Mortgage payments and eligibility rules still matter after job loss."],
 "hong-kong":[[3,2,2,2,2,3,5,5,2,2,2],"Open trade makes cheap imports accessible. High housing costs can still overwhelm households whose earnings disappear."]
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

