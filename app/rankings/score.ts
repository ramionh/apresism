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
 // Favorable receipts are a scenario input, never a community vote.
 "half-tax-republic":[[4,5,4,5,4,4,4,2,4,5,5],"Best case under $16.5 trillion in assumed net receipts. The protected dividend shares income while a rotating chamber shares budget authority. Collection and local solvency remain unproven."],
 // Score the favorable scenario while retaining limits on implementation.
 "citizens-lottery":[[3,5,4,5,3,3,3,4,5,4,5],"Paid service gives ordinary residents authority over AI wealth. Results depend on independent evidence, adequate tax revenue and a representative draw."],
 // Illustrative judgments for proposals whose pilots have yet to run.
 "citizen-founder-homestead":[[3,4,3,3,2,4,4,3,3,3,4],"More people can start a firm, but a business opportunity cannot guarantee an income."],
 "physical-abundance-pact":[[4,4,4,3,4,3,3,3,3,4,3],"Cheaper essentials help even when paychecks shrink, provided new capacity reaches residents."],
 "universal-capitalist-republic":[[3,4,3,3,3,4,4,4,3,4,4],"Shared returns reach displaced workers, but dividends can fall just when families need them."],
 "civic-renaissance":[[3,4,2,4,3,3,3,3,4,3,4],"People gain time and places to spend it together, but shorter hours only help where jobs remain."],
 // Assess the design under displacement and discount implementation uncertainty.
 "singularity-utopia":[[5,5,5,5,5,5,5,3,5,5,5],"This ideal assumes cooperation succeeds everywhere. Its score describes life under that assumption. It says nothing about how likely that outcome is."],
 "singularity-indifference":[[3,3,3,4,3,3,4,4,3,2,3],"Human institutions remain in charge. Local ownership determines whether cheap production translates into secure lives."],
 "singularity-resource-rivalry":[[1,1,2,2,1,1,2,2,1,1,1],"The machine economy grows while human access collapses. Local control of a few independent systems offers limited protection."],
 "common-freedom":[[3,5,4,5,4,3,4,4,4,4,4],"A proposed system, assessed on design. Rights, shared ownership and portable services protect choice. Fiscal stress and untested delivery at scale constrain the score."],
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
 // Credit proposed safeguards without assuming that revenue targets are secured.
 "half-tax":[[3,5,4,3,4,4,4,2,4,4,4],"Half Tax 2.0 gives citizens oversight of a public fund and a way to appeal denials. New trading taxes make capital less mobile. The $16 trillion collection target remains unverified."],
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


// Key explanations by stable model and metric names so sorting never changes the rationale.
export const reasons:Record<string,Record<string,string>>={
 "half-tax-republic":{
   "Viability":"Assumed annual receipts leave $85 billion federally after modeled protections. A $500 billion collection shortfall erases that margin and creates an $80 billion gap.",
   "Fairness":"A child or displaced worker gets the same share of receipts as a major shareholder. Public panels cannot reduce individual shares.",
   "Resilience":"Reserves and a separate investment fund cushion lost wages. The dividend still declines if consumption and profits fall together.",
   "Democratic voice":"Paid panels control discretionary spending at each level. Members can question competing experts and residents can challenge decisions.",
   "Sustainability":"The inherited water and extraction limits constrain resource use. Local panels can fund cleaner infrastructure, but no national electricity ceiling follows.",
   "Scalability":"One national payment formula serves all citizens. Local panels distribute the workload, though training and independent audits take staff.",
   "Free flow of goods":"Domestic and imported goods receive equal VAT treatment and exports are zero-rated. High checkout prices still limit access.",
   "Free flow of capital":"The trading levy and rules on realizing gains make portfolio changes costly. Citizen control of spending does not remove these costs.",
   "Social justice":"Care support opens service to caregivers, and human appeals and court review protect access. Noncitizen residents pay VAT without receiving the dividend.",
   "Equality":"In the favorable case, equal payments replace a large share of lost income for poorer families and panels direct services to neglected neighborhoods. Private wealth gaps persist.",
   "Egalitarianism":"A protected income lets workers turn down unsafe jobs. A person without campaign donors has the same budget vote as a wealthy fellow panelist."
 },
 "citizens-lottery":{
   "Viability":"Royalties and investment income can outlast payrolls. The tax cost of the guaranteed floor remains untested.",
   "Fairness":"Residents without shares receive the same cash payout as investors and can direct project spending.",
   "Resilience":"Reserves and the protected floor buffer a slump, although prolonged losses can halt local projects.",
   "Democratic voice":"A paid, rotating chamber has binding authority. Members can demand competing evidence and publish dissent.",
   "Sustainability":"Public hearings can reveal resource costs, but no binding emissions or water budget applies.",
   "Scalability":"A national draw is feasible in principle. Training 500 new members each year and hearing local claims are demanding.",
   "Free flow of goods":"Project funds can purchase automated goods, but the chamber has no authority to change trade barriers.",
   "Free flow of capital":"A diversified fund can invest across borders. Royalty obligations reduce some private returns.",
   "Social justice":"Accessible service, an independent complaints process and judicial remedies give excluded residents several ways to challenge decisions.",
   "Equality":"Equal payouts and targeted services narrow living-standard gaps while private fortunes persist.",
   "Egalitarianism":"A caregiver can exercise the same budget authority as an executive without raising campaign money or risking a job."
 },
 "citizen-founder-homestead":{
  "Viability": "Annual credits need a durable revenue source as payrolls shrink.",
  "Fairness": "Adults without collateral get tools before making their first sale.",
  "Resilience": "Portable insurance cushions a closure, but customers can disappear across an entire region.",
  "Democratic voice": "Founders can switch providers without gaining a vote over platform rules.",
  "Sustainability": "Subsidized computing increases demand without a power or water budget.",
  "Scalability": "Digital credits travel easily, though robot finance needs local lenders.",
  "Free flow of goods": "Open interfaces help shops reach foreign buyers, subject to customs rules.",
  "Free flow of capital": "Loans support new firms locally while credits cannot be sold or moved abroad.",
  "Social justice": "Access rules help excluded founders, but a rejected borrower lacks a dedicated appeal.",
  "Equality": "Tool access narrows the startup gap while the busiest sellers can still dominate.",
  "Egalitarianism": "Portable benefits make it easier to leave a boss or platform."
},
 "physical-abundance-pact":{
  "Viability": "Land revenue can finance infrastructure even as labor income falls.",
  "Fairness": "Renters benefit when new supply limits the rent increase near transit.",
  "Resilience": "Homes and power plants keep serving families through long job losses, though rent is still due.",
  "Democratic voice": "Town ownership gives residents leverage, but expedited reviews narrow the time to object.",
  "Sustainability": "Compact housing and clean power reduce pressure if grid and habitat checks hold.",
  "Scalability": "Construction crews and transmission lines take time to expand.",
  "Free flow of goods": "Standard designs simplify sourcing without removing import barriers.",
  "Free flow of capital": "Investors can finance projects but must share local gains.",
  "Social justice": "Reviews still need a way for displaced tenants to obtain remedies.",
  "Equality": "Lower essential bills matter most to households with little income.",
  "Egalitarianism": "Affordable homes widen choices, but utilities still control connections."
},
 "universal-capitalist-republic":{
  "Viability": "Resource rents persist after automation, but replacing payroll revenue remains unproven.",
  "Fairness": "Children inherit a stake regardless of family wealth, though older adults miss the initial deposit.",
  "Resilience": "Diversification limits a single firm’s losses while a broad crash still hits household budgets.",
  "Democratic voice": "A trust can represent workers, but owning shares need not give them voting control.",
  "Sustainability": "Diversification spreads financial risk without limiting emissions or water use.",
  "Scalability": "Indexed accounts can expand nationally once trust administration is in place.",
  "Free flow of goods": "Open markets remain available to automated firms, though monopolies may limit choice.",
  "Free flow of capital": "Diversified funds can invest internationally subject to worker equity obligations.",
  "Social justice": "Portable claims survive layoffs, but excluded workers need a route to challenge eligibility.",
  "Equality": "Equal starting deposits narrow inherited gaps without eliminating private fortunes.",
  "Egalitarianism": "A portable asset gives workers more freedom to reject bad terms."
},
 "civic-renaissance":{
  "Viability": "Payroll incentives lose reach when entire occupations disappear.",
  "Fairness": "Pay protections include hourly workers and fellowships recognize unpaid care.",
  "Resilience": "A shorter workweek offers little income protection when there is no employer left.",
  "Democratic voice": "Time off and meeting spaces make participation easier without guaranteeing binding votes.",
  "Sustainability": "Fewer commutes could save energy, but leisure travel may offset savings.",
  "Scalability": "Libraries can host programs widely, while shift coverage is harder to replicate.",
  "Free flow of goods": "Open platforms help exchange ideas but leave physical trade rules intact.",
  "Free flow of capital": "Local grants do little to change cross-border financing.",
  "Social justice": "Privacy protections and support for carers reduce exclusion, though grant decisions need review.",
  "Equality": "Equal weekly pay preserves existing wage gaps and leaves unemployed people behind.",
  "Egalitarianism": "People gain recognition and time outside paid employment without a public reputation score."
},
  "singularity-utopia": {
    "Viability": "Public production meets needs directly even after wage revenues vanish.",
    "Fairness": "Everyone shares the output without buying stock or holding a job.",
    "Resilience": "Abundant clean energy and self-repairing systems keep food, care and housing available indefinitely.",
    "Democratic voice": "People set priorities and can reverse decisions or decline AI advice.",
    "Sustainability": "Production restores habitats and operates within ecological limits by assumption.",
    "Scalability": "The same guarantees reach rural communities and major cities alike.",
    "Free flow of goods": "People freely exchange original goods and designs across borders.",
    "Free flow of capital": "Private investment can move, but shared productive assets offer little scope for transferable financial returns.",
    "Social justice": "Any resident can reject an automated decision and secure a remedy without losing services.",
    "Equality": "Universal access and common ownership eliminate material hardship and concentrated control.",
    "Egalitarianism": "No one needs permission from an employer or machine to pursue a chosen life."
},
  "singularity-indifference": {
    "Viability": "People can still tax rents and profits, but payroll-dependent towns struggle.",
    "Fairness": "Some residents share factory dividends while others depend on a few owners.",
    "Resilience": "Factories keep making goods, yet clinics and housing can still fail locally.",
    "Democratic voice": "Courts and elections remain meaningful even though people cannot direct the superintelligence.",
    "Sustainability": "Off-world power limits direct competition, but human industries still face ecological constraints.",
    "Scalability": "Production scales easily. County-level guarantees vary with taxable wealth.",
    "Free flow of goods": "Cheap goods and designs circulate through ordinary trade, subject to existing barriers.",
    "Free flow of capital": "Private ownership and cross-border investment continue under human law.",
    "Social justice": "People can appeal to courts, though access to counsel and relief varies by place.",
    "Equality": "Owners capture most gains in communities without shared assets.",
    "Egalitarianism": "Human freedom survives, but renters and caregivers may still answer to a narrow group of owners."
},
  "singularity-resource-rivalry": {
    "Viability": "Human tax revenues cannot secure resources the AI refuses to release.",
    "Fairness": "The AI reserves productive capacity for itself while people without assets face rationing.",
    "Resilience": "Independent microgrids keep some services running, but most communities cannot guarantee basic needs.",
    "Democratic voice": "Elections continue, but a vote cannot compel delivery where people have lost control of infrastructure.",
    "Sustainability": "Resource accumulation takes priority over watershed health and ecological recovery.",
    "Scalability": "Expanding machine production consumes more inputs without extending human services.",
    "Free flow of goods": "Limited trade survives outside AI-controlled logistics and stockpiles.",
    "Free flow of capital": "People can still invest in local alternatives, but the AI locks up most critical inputs.",
    "Social justice": "A successful appeal cannot restore access to water or care without enforceable control.",
    "Equality": "Private wells and independent power separate protected households from everyone else.",
    "Egalitarianism": "Dependence on rationing and machine-controlled infrastructure strips residents of everyday autonomy."
},
  "common-freedom": {
    "Viability": "A broad tax base and conservative withdrawals help, but falling wages and profits can coincide. The illustrative budget leaves a recurring gap under stress.",
    "Fairness": "Residents without assets or employment share in public investment returns and retain care, education and income support. Extra funding follows need.",
    "Resilience": "Automatic support and portable care cushion long job losses. Money alone cannot create nurses, accessible homes or emergency reserves.",
    "Democratic voice": "Proportional elections, workplace seats and a resident panel that can force a second vote create several routes to challenge automation decisions. Courts protect dissent.",
    "Sustainability": "Regional water and emissions caps limit resource use by automated production. Imported goods can shift environmental damage elsewhere.",
    "Scalability": "National standards help, but staffing clinics, housing appeals and local deliberation require strong institutions. No country has tested this package at scale.",
    "Free flow of goods": "Open trade supports access to low-cost automated goods. Environmental and safety rules can increase compliance costs for exporters.",
    "Free flow of capital": "Investment and repatriation remain open. Taxing profits and enforcing competition rules may deter some mobile investment.",
    "Social justice": "Legal aid, offline corrections and continuing urgent support during appeals help people challenge automated denials. Enforcement depends on reviewer capacity.",
    "Equality": "Need-weighted services and a tapered income floor narrow gaps in daily living standards. Private ownership of AI can still concentrate wealth.",
    "Egalitarianism": "People can decline work and keep essential services. Tenants and patients remain dependent on local administrators when capacity is scarce."
},
  "star-trek": {
    "Viability": "Replicators can supply staples without wage revenue, provided the power grid stays online.",
    "Fairness": "Access to replicated goods needs neither a job nor shares in the machines.",
    "Resilience": "Local replication insulates households from layoffs, though power outages still matter.",
    "Democratic voice": "Public institutions can oversee replicators, but residents have less say over strategic facilities.",
    "Sustainability": "Local fabrication can reduce freight and waste if energy is clean.",
    "Scalability": "A common design can serve many settlements once each has equipment.",
    "Free flow of goods": "Designs can cross borders cheaply, though scarce physical inputs still need transport.",
    "Free flow of capital": "The imagined moneyless core offers little scope for trading private claims on factories.",
    "Social justice": "Universal provision removes many income screens, though exceptional denials still need review.",
    "Equality": "Private fortunes buy little advantage when ordinary goods can be reproduced on demand.",
    "Egalitarianism": "People can refuse an employer without losing the material basis for independence."
  },
  "atlas-shrugged": {
    "Viability": "Owners can finance automation while customers still have purchasing power.",
    "Fairness": "Nonowners benefit from lower prices only if they retain some income.",
    "Resilience": "A displaced worker has no guaranteed claim on output once savings run out.",
    "Democratic voice": "Owners decide how to deploy machines, leaving outsiders little leverage.",
    "Sustainability": "Profitable efficiency helps, but pollution costs can fall on others.",
    "Scalability": "Investment can spread production faster than it restores demand.",
    "Free flow of goods": "The ideal of voluntary exchange leaves little room for import barriers.",
    "Free flow of capital": "Investors can direct funds and withdraw profits without collective approval.",
    "Social justice": "A person refused service has no guaranteed alternative under voluntary exchange alone.",
    "Equality": "Machine owners compound profits while former workers lose their income stream.",
    "Egalitarianism": "Those controlling productive assets can dictate terms to people without alternatives."
  },
  "anarres": {
    "Viability": "Shared provisioning needs coordination that becomes difficult when technical skills are scarce.",
    "Fairness": "Community stores distribute goods beyond the ranks of employed workers.",
    "Resilience": "Shared stocks cover layoffs, though local shortages can persist.",
    "Democratic voice": "Voluntary associations give residents influence, tempered by pressure to conform.",
    "Sustainability": "Reuse and restraint help ration the inputs that machines still consume.",
    "Scalability": "Intensive local coordination is difficult to reproduce across distant regions.",
    "Free flow of goods": "Isolation limits access to replacement equipment from outside.",
    "Free flow of capital": "Common assets cannot readily be sold to outside investors.",
    "Social justice": "Peers can organize against exclusion, though informal sanctions remain difficult to appeal.",
    "Equality": "No private machine rents can accumulate into a dominant family fortune.",
    "Egalitarianism": "Shared ownership removes bosses, but reputational pressure can still discipline dissent."
  },
  "looking-backward": {
    "Viability": "National credits could replace pay if eligibility survives the disappearance of assigned work.",
    "Fairness": "Equal credits spread automated output across the entire population.",
    "Resilience": "Central stores can keep supplying households through job loss, subject to planning errors.",
    "Democratic voice": "A command hierarchy leaves little local control over production decisions.",
    "Sustainability": "Standardized output can save materials, but consumption credits lack ecological limits.",
    "Scalability": "A common distribution network can reach entire regions with enough logistics capacity.",
    "Free flow of goods": "Central procurement restricts independent purchases from abroad.",
    "Free flow of capital": "National ownership leaves no private equity market in automated plants.",
    "Social justice": "Uniform credits reduce discretion, but mistakes need an independent appeal channel.",
    "Equality": "Equal purchasing allowances sever the link between ownership and consumption.",
    "Egalitarianism": "Material security coexists with a hierarchy that can assign duties."
  },
  "news-from-nowhere": {
    "Viability": "Voluntary effort may leave essential maintenance shifts uncovered.",
    "Fairness": "Goods remain available without proof of work, subject to local supplies.",
    "Resilience": "Shared workshops can meet basic needs through layoffs if repairs continue.",
    "Democratic voice": "Local deliberation gives residents influence but can overlook isolated voices.",
    "Sustainability": "Repair and durable goods reduce the resource cost of abundance.",
    "Scalability": "Volunteer networks may struggle to coordinate a continental power system.",
    "Free flow of goods": "Gifts can travel, but dependable international supply arrangements are unclear.",
    "Free flow of capital": "There are no transferable ownership claims for private investors.",
    "Social justice": "Neighbors can correct exclusion, but there is little formal recourse against local prejudice.",
    "Equality": "Shared provision narrows material differences while geography still affects access.",
    "Egalitarianism": "Free association lets people decline work without submitting to a boss."
  },
  "whuffie": {
    "Viability": "Reputation can ration scarce slots if the scoring network remains trusted.",
    "Fairness": "Low-status people can lose priority even when material supply is ample.",
    "Resilience": "A reputation collapse can remove access precisely when a person needs help.",
    "Democratic voice": "Popular opinion influences allocation but gives unpopular minorities little protection.",
    "Sustainability": "Status competition can reward resource-intensive displays despite efficient production.",
    "Scalability": "Digital reputations can travel widely, though communities must recognize each other’s scores.",
    "Free flow of goods": "Reputation governs priority without specifying customs rules.",
    "Free flow of capital": "Social credit can attract support but gives no clear right to move financial returns.",
    "Social justice": "Biased ratings can reinforce one another without an independent remedy.",
    "Equality": "Priority accumulates among already popular people, reproducing gaps without wages.",
    "Egalitarianism": "Basic independence suffers when neighbors can downgrade someone’s access at will."
  },
  "job-guarantee": {
    "Viability": "Falling tax receipts make an expanding public payroll hard to sustain.",
    "Fairness": "People unable to perform assigned work can miss out on automation gains.",
    "Resilience": "Public wages cushion displacement while useful placements exist.",
    "Democratic voice": "Local project selection can include workers if administrators share control.",
    "Sustainability": "Restoration work helps only if environmental goals guide job creation.",
    "Scalability": "Staffing and supervising useful roles becomes harder as displacement spreads.",
    "Free flow of goods": "Public hiring leaves access to imported equipment to trade policy.",
    "Free flow of capital": "A wage guarantee sets no cross-border investment rules.",
    "Social justice": "An enforceable offer can counter biased private hiring if assignments are accessible.",
    "Equality": "A wage floor narrows earnings gaps while machine ownership remains concentrated.",
    "Egalitarianism": "A public alternative reduces employer leverage but still ties security to work."
  },
  "land-value": {
    "Viability": "Taxable sites remain in place even when payrolls shrink, though valuations require upkeep.",
    "Fairness": "Residents benefit if rents fund transfers, but software profits escape this levy.",
    "Resilience": "Land revenue can fund essentials if governments dedicate it to that purpose.",
    "Democratic voice": "Local tax debates offer influence without direct control of AI firms.",
    "Sustainability": "Discouraging idle sites can reduce sprawl but leaves computing emissions unpriced.",
    "Scalability": "Existing property registers support expansion where appraisals are reliable.",
    "Free flow of goods": "A tax on sites changes neither tariffs nor access to imported machines directly.",
    "Free flow of capital": "Land stays put, but financing rules for foreign buyers remain separate.",
    "Social justice": "Assessment appeals help only if tenants and excluded groups can use them.",
    "Equality": "Capturing land rents reduces one wealth gap while private AI equity compounds.",
    "Egalitarianism": "Less landlord leverage helps, yet other owners still control access to production."
  },
  "community-wealth": {
    "Viability": "Local assets earn returns, but anchor buyers need revenue as wages fall.",
    "Fairness": "Local stakes can retain surplus for residents even when staffing declines.",
    "Resilience": "Essential providers can reinvest locally through a downturn, unless one industry dominates.",
    "Democratic voice": "Community boards offer a route to influence automated investment if seats are inclusive.",
    "Sustainability": "Local sourcing may cut transport without reducing electricity use.",
    "Scalability": "Replication requires capable suppliers and institutions in each locality.",
    "Free flow of goods": "Local purchasing preferences can coexist with imports for unavailable inputs.",
    "Free flow of capital": "Locally rooted ownership can welcome outside loans while limiting control transfers.",
    "Social justice": "Targeted contracts can reach excluded suppliers if awards are transparent.",
    "Equality": "Local wealth circulates more widely, but rich and poor regions start far apart.",
    "Egalitarianism": "Shared assets give residents leverage beyond dependence on one employer."
  },
  "wellbeing-budget": {
    "Viability": "Changing budget priorities is feasible, but it generates no replacement for lost taxes.",
    "Fairness": "Tracking hardship helps only if funding follows the findings.",
    "Resilience": "Indicators can flag shortages but cannot guarantee delivery.",
    "Democratic voice": "Public input depends on who chooses the indicators.",
    "Sustainability": "Resource budgets can expose rising AI power demand alongside material gains.",
    "Scalability": "A common reporting framework can cover regions with different service needs.",
    "Free flow of goods": "Import access depends on how officials balance affordability and local production.",
    "Free flow of capital": "Wellbeing targets leave currency and investment controls largely open.",
    "Social justice": "Disaggregated indicators can expose discriminatory outcomes if agencies act on them.",
    "Equality": "Measuring gaps does not itself redistribute ownership.",
    "Egalitarianism": "Public goals can challenge elite priorities while budget officials retain discretion."
  },
  "degrowth": {
    "Viability": "Lower material demand helps, but public budgets must adapt to a smaller taxable economy.",
    "Fairness": "Sharing essentials can protect low earners when automation cuts hours.",
    "Resilience": "Shorter weeks spread remaining work but cannot cover a complete loss of employment.",
    "Democratic voice": "Decisions about production limits require participatory safeguards.",
    "Sustainability": "Explicit material ceilings constrain the rebound in consumption from cheaper production.",
    "Scalability": "Regional limits can spread if trading partners coordinate resource accounting.",
    "Free flow of goods": "Resource caps may restrict some imports while allowing essential supplies.",
    "Free flow of capital": "Ecological targets can redirect investment without specifying currency controls.",
    "Social justice": "Rationing can protect excluded households if exemptions and appeals exist.",
    "Equality": "Consumption ceilings and social floors can narrow differences in living standards.",
    "Egalitarianism": "Less pressure to earn helps autonomy, but control over quotas matters."
  },
  "parecon": {
    "Viability": "Repeated planning rounds and effort accounting become harder when human input is minimal.",
    "Fairness": "Shared decisions can spread output if people unable to work receive adequate allowances.",
    "Resilience": "Needs can enter plans directly, though errors can delay emergency supplies.",
    "Democratic voice": "Worker and consumer councils give affected people a direct role in allocation.",
    "Sustainability": "Planning can incorporate ecological costs if participants have reliable data.",
    "Scalability": "Coordinating complex supply chains takes time even with computational help.",
    "Free flow of goods": "Councils can plan imports, but the rules for foreign exchange are open.",
    "Free flow of capital": "Collective allocation displaces private trading of productive assets.",
    "Social justice": "Balanced duties and council participation help marginalized members challenge exclusion.",
    "Equality": "Effort-based rewards narrow ownership gaps but may disadvantage people with no tasks.",
    "Egalitarianism": "Sharing both empowering and routine duties directly limits workplace hierarchy."
  },
  "basic-income": {
    "Viability": "Payment infrastructure is straightforward if taxes shift from labor to automation returns.",
    "Fairness": "Everyone receives purchasing power even with no job or financial assets.",
    "Resilience": "The check continues through layoffs, but housing costs can absorb it.",
    "Democratic voice": "Receiving cash grants no vote over which jobs firms automate.",
    "Sustainability": "More spending can raise energy demand unless resource use is priced.",
    "Scalability": "One payment rule can cover millions without matching people to jobs.",
    "Free flow of goods": "Recipients can choose imported goods where existing trade rules permit.",
    "Free flow of capital": "Domestic transfers leave international investment policy unspecified.",
    "Social justice": "Universal eligibility reduces screening but still needs remedies for identity errors.",
    "Equality": "An income floor narrows consumption gaps while ownership stays unequal.",
    "Egalitarianism": "Cash makes refusing bad work easier but cannot remove dependence on landlords."
  },
  "basic-services": {
    "Viability": "Financing providers still requires a tax base that survives wage loss.",
    "Fairness": "Entitlements reach people who own no machines and earn no salary.",
    "Resilience": "Guaranteed access directly protects essentials when earnings disappear.",
    "Democratic voice": "Residents can influence public services if agencies accept user oversight.",
    "Sustainability": "Shared transit and infrastructure can serve more people per unit of energy.",
    "Scalability": "Common standards can spread widely, though rural capacity takes time to build.",
    "Free flow of goods": "Public purchasing can use imports or local suppliers depending on tender rules.",
    "Free flow of capital": "Public funding leaves cross-border private investment rules undecided.",
    "Social justice": "An enforceable service right can support appeals against automated denials.",
    "Equality": "Universal access narrows living-standard gaps even if portfolios differ.",
    "Egalitarianism": "People can leave employers without losing care, though provider discretion remains."
  },
  "wealth-funds": {
    "Viability": "Returns can replace wage taxes if society acquires a meaningful stake early enough.",
    "Fairness": "An equal dividend gives nonworkers an ownership claim on automation profits.",
    "Resilience": "Diversified earnings buffer layoffs, although market crashes can reduce payments.",
    "Democratic voice": "Trustees can represent residents if voting rights and oversight are explicit.",
    "Sustainability": "Portfolio rules can require clean production but returns alone provide no safeguard.",
    "Scalability": "A single portfolio can distribute income nationwide through standard payment channels.",
    "Free flow of goods": "Buying shares gives the fund no direct authority over tariffs.",
    "Free flow of capital": "International diversification is possible but depends on investment mandates.",
    "Social justice": "Universal dividends help excluded households if registration errors can be challenged.",
    "Equality": "Broad asset claims narrow wealth gaps, though existing private fortunes remain.",
    "Egalitarianism": "Independent dividend income limits employer power while trustees retain influence."
  },
  "cooperatives": {
    "Viability": "Shared profits can fund shorter hours if the firm retains customers.",
    "Fairness": "Members share automation savings, but former workers may lose their stake.",
    "Resilience": "Members can spread losses while revenues last, leaving outsiders exposed.",
    "Democratic voice": "Each member can vote directly on whether to automate or reduce hours.",
    "Sustainability": "Member control can prioritize local impacts but does not impose ecological caps.",
    "Scalability": "Networks can share equipment if cooperatives coordinate across industries.",
    "Free flow of goods": "Member ownership does not settle how imported inputs are treated.",
    "Free flow of capital": "Outside lending is possible while voting equity may be restricted.",
    "Social justice": "Members can contest biased decisions, but rejected applicants need separate protection.",
    "Equality": "Internal pay gaps can shrink while nonmembers receive no surplus.",
    "Egalitarianism": "Equal voting rights curb boss authority for members who retain their status."
  },
  "knowledge-commons": {
    "Viability": "Digital designs are cheap to copy once maintenance and computing are funded.",
    "Fairness": "Free access helps nonowners only if they have tools to use the designs.",
    "Resilience": "Open repair plans help households, but files alone cannot supply food or housing.",
    "Democratic voice": "Contributors can inspect and adapt systems where maintainers permit participation.",
    "Sustainability": "Shared designs avoid duplication while compute demand may still grow.",
    "Scalability": "One digital release can reach every connected region at low additional cost.",
    "Free flow of goods": "Plans can cross borders freely while hardware remains subject to customs.",
    "Free flow of capital": "Open licensing sets few rules for moving financing across borders.",
    "Social justice": "Audits can reveal bias, but a technical fix does not ensure individual redress.",
    "Equality": "Access to knowledge spreads faster than ownership of the machines it runs on.",
    "Egalitarianism": "Forking a project reduces dependence on a single platform owner."
  },
  "participatory-planning": {
    "Viability": "Public allocation can redirect existing budgets but cannot refill them after payroll losses.",
    "Fairness": "Residents can prioritize essentials if those most affected can attend.",
    "Resilience": "Local plans can reserve supplies, though larger shocks need outside funding.",
    "Democratic voice": "Direct votes let affected residents decide how to use scarce public resources.",
    "Sustainability": "Residents can fund green projects if environmental costs are visible.",
    "Scalability": "Participation becomes difficult across large and technically complex systems.",
    "Free flow of goods": "Local spending decisions rarely determine border rules.",
    "Free flow of capital": "Public deliberation can shape projects without defining currency transfers.",
    "Social justice": "Accessible assemblies can identify and contest discriminatory allocations.",
    "Equality": "Shared priorities can improve services without redistributing AI wealth.",
    "Egalitarianism": "Giving residents decision rights reduces dependence on administrators."
  },
  "zero-marginal-cost": {
    "Viability": "Near-free copies still require financing for networks, storage and upgrades.",
    "Fairness": "Shared production cuts recurring costs for households with access to the network.",
    "Resilience": "Local generation and sharing can cushion income loss if backup systems work.",
    "Democratic voice": "Users can help govern shared infrastructure where ownership is distributed.",
    "Sustainability": "Renewable sharing can lower waste, though hardware still consumes materials.",
    "Scalability": "Connected networks can expand where grids and storage are available.",
    "Free flow of goods": "Local production reduces some import needs without specifying trade barriers.",
    "Free flow of capital": "Shared networks can use outside financing under different ownership rules.",
    "Social justice": "Low prices ease exclusion, but disconnected users need a route to access.",
    "Equality": "Cheap supply narrows consumption gaps while infrastructure owners retain advantages.",
    "Egalitarianism": "Producing and sharing locally reduces dependence on monopoly suppliers."
  },
  "postcapitalism": {
    "Viability": "Peer production can replace some wage work if physical infrastructure remains funded.",
    "Fairness": "Open collaboration spreads valuable output beyond paying customers.",
    "Resilience": "Shared information remains available after job loss if networks stay online.",
    "Democratic voice": "Participants can organize alternatives where platforms allow independent governance.",
    "Sustainability": "Cheap copying cuts duplication but leaves energy consumption unresolved.",
    "Scalability": "Networks replicate easily, though material production requires local facilities.",
    "Free flow of goods": "Information moves cheaply, while physical trade still depends on border policy.",
    "Free flow of capital": "Collaborative production leaves financial transfers to surrounding institutions.",
    "Social justice": "Open participation helps if affected users can challenge platform exclusions.",
    "Equality": "Shared information reduces access gaps, though computing resources remain uneven.",
    "Egalitarianism": "Independent networks can weaken the gatekeeping power of employers."
  },
  "doughnut-economics": {
    "Viability": "Social floors require stable resources even when incomes and tax receipts fall.",
    "Fairness": "Minimum living standards prioritize households excluded from automation profits.",
    "Resilience": "Explicit floors protect essentials if agencies can enforce delivery.",
    "Democratic voice": "Public targets give residents leverage where local participation is meaningful.",
    "Sustainability": "Planetary boundaries directly limit the footprint of expanding automated output.",
    "Scalability": "Ecological budgets require coordination across regions that share supply chains.",
    "Free flow of goods": "Imports remain possible but embodied resource use can constrain them.",
    "Free flow of capital": "Investment must fit local limits, while transfer rules remain unspecified.",
    "Social justice": "Tracking unmet needs can expose structural exclusion and guide remedies.",
    "Equality": "A floor for everyone narrows deprivation without fully equalizing asset ownership.",
    "Egalitarianism": "Minimum rights help independence while enforcement bodies retain discretion."
  },
  "automated-luxury": {
    "Viability": "Automation can supply many goods if energy and capital costs are covered.",
    "Fairness": "Universal provision gives everyone access to output without earning a wage.",
    "Resilience": "Abundant supply buffers layoffs, provided critical infrastructure keeps working.",
    "Democratic voice": "Broad access alone leaves open who controls automated production.",
    "Sustainability": "Universal high consumption puts pressure on scarce minerals and electricity.",
    "Scalability": "Automation can replicate production at scale where infrastructure exists.",
    "Free flow of goods": "Abundance does not specify how customs authorities treat physical goods.",
    "Free flow of capital": "Public abundance can coexist with different international financing rules.",
    "Social justice": "Universal access helps, but discriminatory allocation still requires appeal rights.",
    "Equality": "The ideal extends high living standards to people without assets or jobs.",
    "Egalitarianism": "Material independence limits employer coercion, though machine operators retain power."
  },
  "another-now": {
    "Viability": "Shared corporate rights rely on a transition from investor control to personal shares.",
    "Fairness": "Worker shares distribute profits broadly if displaced people keep access to income.",
    "Resilience": "Dividends and shared control help absorb layoffs, though earnings can fluctuate.",
    "Democratic voice": "Personal voting shares give workers a direct say over automation.",
    "Sustainability": "Worker control allows environmental goals but sets no binding resource ceiling.",
    "Scalability": "Economy-wide rules can spread, though changing corporate finance takes coordination.",
    "Free flow of goods": "Changing company ownership need not settle trade policy.",
    "Free flow of capital": "Nontransferable shares sharply restrict foreign purchases of corporate control.",
    "Social justice": "Equal voting rights help challenge biased workplace systems where membership extends.",
    "Equality": "Shared profits narrow gaps but access outside firms remains important.",
    "Egalitarianism": "One vote per worker prevents wealthy shareholders from buying extra authority."
  },
  "governing-the-commons": {
    "Viability": "Collective maintenance works where users can monitor costs and contributions.",
    "Fairness": "Shared rules can reserve essential resources for people without wages.",
    "Resilience": "Local reserves help until a shortage extends beyond the group.",
    "Democratic voice": "Users can revise allocation rules directly as automation changes needs.",
    "Sustainability": "Monitoring and agreed limits can protect shared energy or water supplies.",
    "Scalability": "Locally specific rules are difficult to extend to distant, anonymous users.",
    "Free flow of goods": "Communities can exchange supplies subject to external trade rules.",
    "Free flow of capital": "Resource governance alone sets no common investment regime.",
    "Social justice": "Local dispute resolution helps members but may leave outsiders unheard.",
    "Equality": "Shared access narrows gaps within the group while regional resources vary.",
    "Egalitarianism": "Self-governance reduces reliance on distant owners if members can challenge leaders."
  },
  "half-tax": {
    "Viability": "The federal share rises from 25% to 33%, but the $16 trillion target requires $3.456 trillion in unverified new receipts. Retirement protections still need funding.",
    "Fairness": "Every citizen, including children and people without shares or jobs, receives an equal claim on half of tax receipts and half of sustainable fund distributions.",
    "Resilience": "A public fund could cushion falling consumption taxes as automation lowers prices. Its assets take time to build and market returns fluctuate.",
    "Democratic voice": "Elected trustees give citizens a voice in the fund and a complaints process. Workers still lack a direct vote on automation at private firms.",
    "Sustainability": "Enforceable water and extraction limits constrain resource use as AI production grows. They leave electricity demand outside those limits.",
    "Scalability": "Uniform payments can reach millions through one national system. Land valuations, cross-border profits and local budgets require more administrative capacity.",
    "Free flow of goods": "Imports face the same VAT as domestic goods and exports are zero-rated. A fully passed-through VAT still raises a $100 purchase to $150.",
    "Free flow of capital": "A transaction levy and tighter gains taxation add friction when investors sell and redeploy capital across borders. The proposal permits transfers.",
    "Social justice": "Human review gives people a way to contest payment denials. Disability and survivor protections remain explicit, but noncitizen residents still receive no dividend.",
    "Equality": "An equal dividend and shared investment returns narrow income gaps. The target payment of $25,168 is conditional and private wealth remains concentrated.",
    "Egalitarianism": "A payment independent of work gives people more freedom to refuse unsafe shifts. Citizen trustees oversee shared assets, though private firms retain control of most workplaces."
  },
  "us-capitalism": {
    "Viability": "Firms can finance automation, but demand weakens when customers lose earnings.",
    "Fairness": "Owners receive the profits while displaced households depend on price cuts or transfers.",
    "Resilience": "Losing wages can also disrupt access to job-linked benefits and housing.",
    "Democratic voice": "Elections offer indirect influence while investment choices largely stay with owners.",
    "Sustainability": "Lower production costs can increase consumption faster than efficiency saves energy.",
    "Scalability": "Large capital markets can finance automated systems across many industries.",
    "Free flow of goods": "Trade networks support imports, though tariffs and strategic restrictions can intervene.",
    "Free flow of capital": "Private investors can generally move funds widely, with some screening.",
    "Social justice": "Legal challenges are possible, but households without resources may struggle to contest automated decisions.",
    "Equality": "Returns compound for shareholders as nonowners lose their main income.",
    "Egalitarianism": "People without savings remain dependent on owners for jobs or essential services."
  },
  "democratic-socialism": {
    "Viability": "Public stakes can capture AI profits if investment institutions remain accountable.",
    "Fairness": "Shared ownership spreads gains beyond workers if public funds include nonmembers.",
    "Resilience": "Public returns can sustain services through job loss, though profits fluctuate.",
    "Democratic voice": "Worker votes and democratic public investment give affected groups direct authority.",
    "Sustainability": "Collective control permits ecological budgets but does not guarantee them.",
    "Scalability": "National funds can support many regions if local institutions coordinate.",
    "Free flow of goods": "Social ownership can coexist with extensive trade in finished goods.",
    "Free flow of capital": "Keeping strategic assets under social control limits transfers of voting equity.",
    "Social justice": "Democratic oversight can support remedies if displaced people retain representation.",
    "Equality": "Shared capital income narrows wealth gaps without eliminating all private holdings.",
    "Egalitarianism": "Distributed control directly limits the ability to buy authority over other people."
  },
  "communism": {
    "Viability": "Common production can operate without payroll taxes if coordination handles residual scarcity.",
    "Fairness": "Need alone determines entitlement in the ideal, including for people with no paid tasks.",
    "Resilience": "Shared output protects access during job loss, though physical shortages still require rationing.",
    "Democratic voice": "Collective ownership leaves the precise method for resolving disputes open.",
    "Sustainability": "Production for need may reduce waste but requires explicit ecological limits.",
    "Scalability": "Universal allocation is conceivable, though complex supply coordination remains unresolved.",
    "Free flow of goods": "Communities can exchange goods without a detailed international trade mechanism.",
    "Free flow of capital": "Private claims on jointly owned factories cannot circulate as investment assets.",
    "Social justice": "Universal entitlement requires independent safeguards against biased assessments of need.",
    "Equality": "Common ownership removes private machine rents as a source of class wealth.",
    "Egalitarianism": "The classless ideal explicitly removes the authority attached to owning productive assets."
  },
  "china": {
    "Viability": "State enterprises can direct investment despite lost payroll revenue if projects remain productive.",
    "Fairness": "Public ownership creates a route to share profits but gives households no automatic dividend.",
    "Resilience": "Coordinated supply helps during disruption if distribution reaches displaced households.",
    "Democratic voice": "Residents have limited direct influence over strategic enterprise decisions.",
    "Sustainability": "State planning can redirect energy use while industrial expansion increases demand.",
    "Scalability": "National industrial coordination can extend automated capacity across regions.",
    "Free flow of goods": "Export supply chains support extensive goods movement, subject to strategic controls.",
    "Free flow of capital": "Financial controls can impede moving investment proceeds abroad.",
    "Social justice": "A centralized allocation error could affect many households with limited independent recourse.",
    "Equality": "Public investment may broaden access while private ownership and regional gaps persist.",
    "Egalitarianism": "Control concentrated in officials and enterprise managers limits equal standing."
  },
  "nordic-welfare": {
    "Viability": "Existing services provide a foundation but wage-funded programs need replacement revenue.",
    "Fairness": "Broad public entitlements reach people outside paid employment without requiring equity ownership.",
    "Resilience": "Income insurance and services buffer prolonged displacement if funding adapts.",
    "Democratic voice": "Organized bargaining and elections offer influence, though nonworkers can lose union representation.",
    "Sustainability": "Shared infrastructure can conserve resources if electricity demand is managed.",
    "Scalability": "Established national programs can reach regions with different labor markets.",
    "Free flow of goods": "Trade-oriented production supports imports while sector rules still apply.",
    "Free flow of capital": "Cross-border investment can finance automation under regulated market conditions.",
    "Social justice": "Benefits and review mechanisms can protect excluded households if access remains broad.",
    "Equality": "Public services compress living-standard gaps even where capital ownership differs.",
    "Egalitarianism": "Independent access to services reduces employer power while administrative discretion remains."
  },
  "laos": {
    "Viability": "Debt obligations can absorb export income needed to replace falling wage revenue.",
    "Fairness": "Power sales may reward project owners before households without assets.",
    "Resilience": "Dependence on imported equipment makes service interruptions harder to absorb.",
    "Democratic voice": "Communities have limited leverage over large financing and export contracts.",
    "Sustainability": "Power projects can support clean production but also impose local ecological costs.",
    "Scalability": "Regional links can spread benefits if infrastructure reaches remote households.",
    "Free flow of goods": "Export corridors improve access while transport and import financing constrain trade.",
    "Free flow of capital": "Foreign currency constraints can impede investment repayments.",
    "Social justice": "Rural households may struggle to challenge exclusion from project benefits.",
    "Equality": "Export income can concentrate where infrastructure is owned and financed.",
    "Egalitarianism": "Dependence on project operators limits bargaining power after local jobs decline."
  },
  "vietnam": {
    "Viability": "Exports can finance automation if domestic firms retain enough of the value created.",
    "Fairness": "When assembly jobs disappear, foreign owners can capture much of the productivity gain.",
    "Resilience": "Households reliant on factory wages face exposure if many plants automate together.",
    "Democratic voice": "Workers have limited control over investment decisions made by overseas parent firms.",
    "Sustainability": "Efficient factories can reduce waste while expanding electricity demand.",
    "Scalability": "Existing manufacturing networks can extend new production methods across provinces.",
    "Free flow of goods": "Export supply chains give producers access to imported inputs and overseas buyers.",
    "Free flow of capital": "Foreign factories attract capital while transfer conditions can vary across sectors.",
    "Social justice": "Displaced suppliers may have few ways to appeal decisions taken abroad.",
    "Equality": "Local supplier development could narrow gaps if technical income stays domestic.",
    "Egalitarianism": "Dependence on lead firms limits local autonomy over automation decisions."
  },
  "cuba": {
    "Viability": "Public distribution needs imported parts and currency that may be hard to obtain.",
    "Fairness": "Public provision can reach nonworkers if scarce supplies arrive.",
    "Resilience": "Distribution channels can continue after job loss but shortages limit protection.",
    "Democratic voice": "Central allocation gives households limited direct influence over priorities.",
    "Sustainability": "Constrained consumption limits some demand while aging equipment can waste energy.",
    "Scalability": "Scaling automated production is difficult when replacement inputs are restricted.",
    "Free flow of goods": "Domestic licensing and external sanctions constrain purchases across borders.",
    "Free flow of capital": "Currency constraints and sanctions severely limit financial transfers.",
    "Social justice": "People excluded from official channels may lack a practical independent alternative.",
    "Equality": "Public basics narrow some gaps while access to foreign currency creates others.",
    "Egalitarianism": "Reliance on administrators for scarce goods can reinforce hierarchy."
  },
  "switzerland": {
    "Viability": "Financial capacity and productive firms can support adaptation if revenue shifts away from labor.",
    "Fairness": "Benefits depend on whether investment income reaches households without portfolios.",
    "Resilience": "Local services buffer layoffs, but resources can differ across cantons.",
    "Democratic voice": "Direct voting offers citizens a strong route to challenge public allocation rules.",
    "Sustainability": "Local decisions can support efficiency while imported production shifts impacts abroad.",
    "Scalability": "Federal coordination can spread solutions while allowing local adaptation.",
    "Free flow of goods": "Industrial trade is relatively open while agricultural protection limits some imports.",
    "Free flow of capital": "International financial intermediation makes moving investment and returns central to this scenario.",
    "Social justice": "Local voting and legal review can help contest exclusions, though coverage differs.",
    "Equality": "Concentrated portfolios can offset the equalizing effects of public services.",
    "Egalitarianism": "Local self-government limits centralized control but wealth still buys influence."
  },
  "singapore": {
    "Viability": "Global investment and public infrastructure offer financing beyond employment taxes if trade holds up.",
    "Fairness": "Public housing helps many households while eligibility and loan burdens limit protection.",
    "Resilience": "Housing provision can stabilize families through job loss if payments remain manageable.",
    "Democratic voice": "Residents can influence policy indirectly while major development decisions remain centralized.",
    "Sustainability": "Dense infrastructure can save land but computing competes for energy and water.",
    "Scalability": "A compact urban system may be difficult to extend to widely separated communities.",
    "Free flow of goods": "Port-centered exchange makes access to imported goods a core strength.",
    "Free flow of capital": "Attracting mobile international investment favors broad entry and exit for capital.",
    "Social justice": "Public programs can address hardship if excluded residents have effective appeals.",
    "Equality": "Housing access reduces some gaps while investment returns remain uneven.",
    "Egalitarianism": "Dependence on program eligibility and concentrated decision-making can constrain autonomy."
  },
  "hong-kong": {
    "Viability": "Finance and trade can persist without mass employment, but domestic demand remains vulnerable.",
    "Fairness": "Cheap imports offer limited relief to people without income facing high rent.",
    "Resilience": "Open markets can transmit external shocks quickly to households with few reserves.",
    "Democratic voice": "Displaced residents have little direct say over large financial investment decisions.",
    "Sustainability": "Import dependence can shift the ecological cost of consumption elsewhere.",
    "Scalability": "A specialized trading hub relies on external producers and is difficult to generalize.",
    "Free flow of goods": "Free-port rules keep customs barriers low for goods from automated producers.",
    "Free flow of capital": "Currency convertibility and free movement of capital directly support investment mobility.",
    "Social justice": "Open trade offers little direct recourse against discriminatory housing or credit algorithms.",
    "Equality": "Asset owners can retain large gains while former workers still face scarce housing.",
    "Egalitarianism": "Reliance on property owners can persist even when manufactured goods are cheap."
  }
}
