import {Reveal} from './reveal'
import {Lab} from './lab'
import {topics,discord,youtube,comparisons,singularities,thriving} from './library'
import {Proposal} from './proposal'
import {JsonLd,partLabels,publisher,site,standings} from './seo'
// Render the full brief on the server and keep the voting payload small.
const brief=[
  [
    "A Friday off, or a Friday without pay?",
    "Imagine a pharmacy automates its inventory and cuts Maya’s week from five shifts to four. Her rent stays the same. Under this proposal, she keeps her doctor and her daughter’s school place. A cash supplement rises automatically as earnings fall. Her coworkers can bargain over whether the next productivity gain becomes higher pay, shorter hours or both. She can leave for a competitor, start a cooperative or spend Friday caring for her father.",
    "The aim is to give more people real choices over their time. This is an original America After AI proposal for a high-income democracy, not a tested national system. The ILO measures how AI could change tasks. Prolonged mass displacement is the stress test here, not a forecast."
  ],
  [
    "Who governs?",
    "Adults elect a parliament by proportional representation every four years. A majority chooses the prime minister and can replace one only by agreeing on a successor. An independent election commission oversees voting and publishes political donations. Regions run schools, clinics and housing under national access standards. Grants follow population, health needs, poverty and local costs so that a poor tax base does not dictate a child’s future.",
    "Each year a paid panel of residents drawn by lot to reflect the population hears competing budgets, questions officials and can force a second recorded parliamentary vote. Childcare, translation and disability access make service practical. The panel cannot cancel an election or overrule a court. OECD research informs the process. Its specific powers are a design choice."
  ],
  [
    "Human rights and freedom",
    "Everyone under the state’s authority has equal protection, due process, privacy and freedom of speech, religion, movement, association and peaceful dissent. People can organize a union, own property, publish criticism and refuse work without losing essentials. No majority may vote away a minority’s basic rights. Courts with staggered, nonrenewable appointments can strike down violations. Emergency powers expire after 30 days unless renewed by parliament and remain reviewable.",
    "No social score or automated system may make a final adverse benefits decision. A resident can see the evidence, correct it offline and obtain a written human decision within seven days. Emergency housing and necessary care continue during appeal. Independent legal aid can take a denial to court. Publish reversals and delays, never individual case files."
  ],
  [
    "Education that follows the learner",
    "Guarantee early learning, public schooling, meals, disability support and a tuition-free first vocational or higher-education qualification. Weight school grants toward disadvantage and fund rural transport. Adults can return for modular study with paid training leave. Publish completion and learning gains so weak programs lose contracts without stranding students.",
    "US school finance reforms studied by Jackson, Johnson and Persico suggest that sustained spending increases helped lower-income children especially. Whether new money improves reading in a given district still depends on what schools do with it."
  ],
  [
    "Health care that survives a job loss",
    "Enroll residents automatically in a publicly financed plan covering primary, hospital, mental, reproductive and dental care, essential medicines and long-term support. Allow a choice of accredited public, nonprofit or private providers. Pay primary teams more for complex patients. Set urgency-based wait limits and fund an alternate provider when a clinic misses them. Publish staffing gaps alongside waiting times.",
    "In the Oregon Medicaid experiment, coverage nearly eliminated catastrophic out-of-pocket expenses and improved depression screening results. Several physical measures showed no significant improvement after two years. Measure health and financial protection separately."
  ],
  [
    "A home people can keep",
    "Offer immediate permanent housing with voluntary support to people experiencing chronic homelessness. Expand the supply for everyone else by allowing apartments near transit, leasing public land to nonprofit builders and financing mixed-income rentals at cost. Preserve private renting and ownership. Pair new construction with relocation help and a right to return.",
    "When homes are scarce, publish priority rules based on urgency and use a lottery among equal claims. Fund accessible alternatives during a wait. Canada’s At Home/Chez Soi study reported stable housing for 73% of Housing First participants versus 32% with usual care. That finding concerns people experiencing homelessness and mental illness. It cannot tell a city how many units to build."
  ],
  [
    "Equality and a share in automation",
    "Private firms, cooperatives and public utilities coexist. Competition authorities can require interoperability and break up abusive monopolies. Workers elect a third of large-company boards and bargain across an industry over wages, hours and automation plans. Keep trade and investment open subject to transparent competition, safety and environmental rules. Cap emissions and water use by region and auction limited permits.",
    "Give residents an income supplement that falls by 40 cents for each additional dollar earned until it reaches zero. For example, a $1,000 monthly maximum becomes $600 at $1,000 of earnings. Someone earning $100 more keeps $60 before other taxes. Set the actual maximum from local living costs and a funded budget. Retain disability and care supplements and check combined benefit withdrawals for hidden penalties."
  ],
  [
    "Who pays when payrolls shrink?",
    "Start with existing education, health and housing budgets. Finance additional recurring costs through progressive personal income taxes covering wages and capital income, land-value taxes with hardship deferrals, and taxes on corporate profits and resource rents. Credit replaced spending only once. Publish the change in taxes, private premiums, fees and benefits by income group. This model retains taxes on earnings.",
    "A public trust acquires diversified investments using resource proceeds and equity negotiated for public investment. Independent managers publish holdings and fees. Elected trustees oversee them, with conflict rules and an external audit. Neither ministers nor trustees can direct loans to favored firms. A dollar deposited in the trust cannot also fund today’s services."
  ],
  [
    "A budget a voter can check",
    "Illustration for a region of one million residents. Suppose expanding services costs $1,200 per resident annually and 200,000 people receive an average $400 monthly supplement. That is $1.20 billion for services and $960 million for cash. After $600 million of verified savings, the region needs $1.56 billion in new recurring receipts. On a $60 billion taxable base that equals 2.6% of the base, before behavioral changes. These are example inputs, not cost estimates.",
    "If the base shrinks by a fifth, the same rate raises $1.248 billion. If another 50,000 people need the same supplement, the annual gap reaches $552 million. Use reserves for a temporary shock. For a persistent gap, require a public vote in parliament on revenue changes and slower expansion. Do not launch permanent entitlements on the strength of future investment gains."
  ],
  [
    "The dividend comes last",
    "Once funded, distribute up to 3% of the trust’s trailing five-year average value annually, equally to residents. Reduce payouts when needed to preserve real capital. A $10 billion fund serving one million residents would pay at most $300 each per year at that valuation. Alaska offers evidence on modest dividends and Norway illustrates long-term withdrawal discipline. Neither proves a fund can replace wages.",
    "If AI drives prices toward zero, taxes on sales and profits may disappoint together. Publish separate scenarios for falling wages, weak profits and rising rents. A trust concentrated in the same AI firms that pay most of the taxes would compound that risk."
  ],
  [
    "How to decide whether it works",
    "Before rollout, publish six measures. Track reading proficiency by age 10, timely remedies for substantiated rights violations, the share reporting they feel free to speak or organize without fear, the gap in disposable income after housing between the median and bottom fifth, unmet medical need, and the share of people in stable housing. Also track life satisfaction, unwanted work hours, care time, emissions and public debt. Check reporting barriers rather than treating fewer complaints as success.",
    "For the combined measure, use an annual anonymous household survey. Count a household if all school-age children meet the agreed learning threshold with appropriate accommodations, no member reports an unresolved rights violation or fear of peaceful dissent, disposable income after housing reaches 60% of the size-adjusted median, needed care was received and housing was stable for the past year. Publish the share meeting all applicable minimum standards, each result separately and outcomes by income, disability, age, region and minority status, with privacy protections. Reject proposals that violate rights. Among affordable alternatives, favor the one helping the most people meet all standards, breaking ties by the improvement for the worst-served group. A gain in average satisfaction cannot excuse a rights violation."
  ],
  [
    "A test that could change our minds",
    "Start with 12 comparable districts. Pair them by baseline need, randomly phase extra clinics, tutoring, housing support and the supplement into one district per pair, then extend successful measures to the rest. Everyone keeps current services and legal protections. Pre-register the analysis, check sample size and expand the trial if necessary. In a separate, adequately powered trial, compare the package with equal-cost cash assistance.",
    "After three years, require at least a five-percentage-point improvement over comparison districts in the share meeting all applicable standards, no material deterioration for disadvantaged groups and a funded recurring budget. Report uncertainty and spillovers. Pause if rents absorb the supplement or waiting times grow. Follow education and health for a decade. The pilot can test services. Constitutional changes need separate democratic approval and independent review."
  ]
]
const mission='If machines can do the work, who gets to live well? We believe everyone deserves a voice in deciding who owns the technology and how we share what it produces.'
// Lead with the highest scores and always show where the US lands.
const leaders=standings.filter((s,i)=>i<5||s.topic.slug==='us-capitalism')
function Brand(){return <a className="brand" href="#top"><img src="/icon.svg" width="35" height="35" alt=""/>America After AI</a>}
export default function Home(){
 return <main id="top"><Reveal/><JsonLd data={[publisher,{'@type':'WebSite','@id':site+'/#website',name:'America After AI',url:site,publisher:{'@id':publisher['@id']}}]}/>
 <header><Brand/><nav><a href="#mission">Mission</a><a href="#thesis">The thesis</a><a href="#models">Models</a><a href="/rankings">Rankings</a><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a></nav><a className="outline" href="/forum">Open forum <span>↗</span></a></header>
 <section className="hero">
 <div className="art"><img fetchPriority="high" src="/commons.webp" alt="A classical marble head rising from a city of factories against a vermilion sun"/></div>
 <div className="copy">
 <small><i/> Independent nonprofit think tank</small>
 <h1><span>What comes </span><span>after </span><span><em>capitalism?</em></span></h1>
 <p>America After AI studies how we could share wealth, power and purpose when AI can do most of the work.</p>
 <div className="actions"><a className="solid" href="/rankings">See the rankings <span>→</span></a><a className="line" href="#thesis">Read the thesis ↓</a></div>
 </div></section>
 <section id="rankings" className="paper leaders">
 <div>
 <small><i/> The rankings</small>
 <h2>Which economy works after AI?</h2>
 <p>We scored every model from 0 to 100 on fairness, resilience, democratic voice and eight other tests. See what leads, where US capitalism lands and why.</p>
 <div className="actions"><a className="solid" href="/rankings">Compare every score <span>→</span></a><a className="line" href="/rankings#scorecard">Cast your vote</a></div>
 </div>
 <div>
 <ol>{leaders.map(({topic,score,rank,tied})=><li key={topic.slug} className={topic.slug==='us-capitalism'?'us':''}><a href={'/models/'+topic.slug}><span className="place">{tied?'T':''}{rank}</span><span className="model">{topic.name}</span><b>{score.toFixed(1)}</b><span className="bar"><span style={{width:score+'%'}}/></span></a></li>)}</ol>
 <p className="note">Illustrative AI judgments, not votes or forecasts. Some models are fictional. T marks a tie.</p>
 </div>
 </section>
 <section id="mission" className="dark">
 <small><i/> Our mission</small>
 <h2>{mission.split(' ').map((word,i)=><span key={i} style={{animationRangeStart:'entry '+(5+i*1.3)+'%',animationRangeEnd:'entry '+(22+i*1.3)+'%'}}>{word} </span>)}</h2>
 <p>America After AI explores how people could make a living when machines do most of the work. We compare alternatives, expose their costs and invite the people affected to challenge our conclusions.</p>
 </section>
 <section id="thesis" className="paper">
 <small><i/> 01 &nbsp; / &nbsp; The founding thesis</small>
 <h2>When wages disappear,<br/><em>who can afford abundance?</em></h2>
 <div className="split"><article>
 <p>Imagine a bakery that can make twice as much bread with half the staff. The owner can cut prices. The baker who lost a paycheck still has to pay rent. Now imagine the same change spreading through transportation, medicine, accounting and software.</p>
 <h3>Labor as a cost and an income</h3>
 <p>Our starting point is labor arbitrage. Firms seek cheaper ways to do the same work, first across regions and increasingly across people and machines. What looks like a saving on one firm’s payroll is lost income on a household balance sheet.</p>
 <p>For the economy as a whole, output can rise while labor’s share falls. If owners save much of the gain, and investment, transfers or lower prices fail to fill the gap, producers can face weak demand even as capacity expands.</p>
 <h3>The last copy costs almost nothing</h3>
 <p>Jeremy Rifkin’s <a className="booklink" href="/#zero-marginal-cost"><em>The Zero Marginal Cost Society</em></a> asks what happens when the next unit becomes nearly free. Consider a textbook. Writing and editing the first edition takes months. Sending one more digital copy costs very little. A printed copy still needs paper, transport and energy.</p>
 <p>With fixed cost F, constant marginal cost c, quantity Q and price P, the economics are simple.</p>
 <div className="math">Average cost = F / Q + c<br/>Profit = (P − c) × Q − F</div>
 <p>When competitors can freely copy the product and buyers can switch, price may approach marginal cost. At that price the publisher cannot recover the cost of the first edition through individual sales. A library consortium could pay for the first edition and let everyone read it.</p>
 <h3>Scarcity moves</h3>
 <p>Cheap intelligence can coexist with expensive electricity, scarce land and concentrated chip ownership. Firms may keep earning rents by controlling access. Capitalism could survive in that form while failing to distribute its gains. A society can have enough productive capacity to meet people’s needs and still deny them access.</p>
 <h3>What would change our minds?</h3>
 <p>We use “singularity” for a hypothetical point at which AI accelerates technical progress beyond our ability to forecast it. No date is assumed. Our stronger scenario requires automation to displace paid tasks faster than new ones appear, across many sectors, for years.</p>
 <p>If new work absorbs displaced workers at comparable pay, or falling prices and widely held assets sustain purchasing power, the case for replacing wage-based distribution weakens. We would track median disposable income after housing and energy, the labor share of output and the ownership of productive assets together.</p>
 </article><Lab/></div>
 </section>
 <section id="models" className="paper">
 <small><i/> 02 &nbsp; / &nbsp; Model library</small><h2>{topics.length} ways to rethink the economy.</h2>
 <p>Explore public policies, research and imagined economies. Fiction lets us question assumptions. It cannot tell us whether a system works in practice. Each review separates the source from our assessment and proposed experiment.</p><a className="line" href="/rankings">Compare models and vote →</a><p className="jumps"><a href="#common-freedom">The Common Freedom Republic ↓</a> &nbsp; <a href="#half-tax">Half Tax 2.0 ↓</a> &nbsp; <a href="#star-trek">Explore fiction ↓</a> &nbsp; <a href="#job-guarantee">New policies and research ↓</a></p>
 {/* Hold AI capability constant so readers can compare different goals. */}
 <h3 id="singularity">Three Americas after the singularity</h3>
 <p>Imagine AI can improve itself faster than people can follow and can run much of the economy on its own. What happens to one family in Atlanta depends on what that intelligence wants. These fictional scenarios compare human outcomes. Their scores do not predict which future is most likely.</p>
 <p className="jumps" style={{display:'flex',flexWrap:'wrap',gap:'0.6rem 1.2rem'}}>{singularities.map(s=><a key={s.slug} href={'#'+s.slug}>{s.name} ↓</a>)}</p>
 {/* Give each proposal a direct link and preserve independent voting. */}
 <h3 id="thriving">Six ways to share the gains from AI</h3>
 <p>What could a household gain from automation? Tools to start a business, a cheaper home, a share of the profits, more time together or a vote on how to spend the surplus. Each proposal includes a pilot to test who benefits.</p>
 <p className="jumps" style={{display:'flex',flexWrap:'wrap',gap:'0.6rem 1.2rem'}}>{thriving.map(s=><a key={s.slug} href={'#'+s.slug}>{s.name} ↓</a>)}</p>
 {/* Keep every case accessible directly from the library index. */}
 <h3 id="systems">Economic systems and case studies</h3>
 <p>Use these comparisons to test a proposal against an existing economy or a political theory. Each case highlights one institutional choice.</p>
 <p className="jumps" style={{display:'flex',flexWrap:'wrap',gap:'0.6rem 1.2rem'}}>{comparisons.map(c=><a key={c.slug} href={'#'+c.slug}>{c.name} ↓</a>)}</p>
 {topics.map(({name,question,parts,author,refs,slug},i)=><details key={name} id={slug}><summary><small>{String(i+1).padStart(2,'0')}</small><span>{name}{author&&<small className="by">{author}</small>}</span></summary><div className="inside"><h3>{question}</h3>{parts.map((part,j)=><p key={j}><b>{partLabels(topics[i])[j]}</b>{part}</p>)}</div>
 {slug==='common-freedom'&&<article style={{maxWidth:'68ch',margin:'2rem auto 4rem',lineHeight:1.55}}>
  <small>America After AI research proposal / Full plan</small>
  {brief.map(([title,...paragraphs])=><div key={title}><h3>{title}</h3>{paragraphs.map(p=><p key={p}>{p}</p>)}</div>)}
  <a className="line" href="/rankings">Compare all eleven ratings →</a>
 </article>}
 <div className="refs"><small>References</small>{refs.map(([title,url,note])=><p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a>{note}</p>)}<a className="line" href={"/models/"+slug}>Scores and reasoning →</a> &nbsp; <a className="line" href={"/forum/"+slug}>Discuss this model →</a></div></details>)}
 </section>
 <section id="research" className="paper">
 <small><i/> 03 &nbsp; / &nbsp; Research notes</small><h2>How we test a proposal.</h2>
 <div className="split"><article>
 <h3>Start with a real alternative</h3>
 <p>Compare each proposal with current policy and the best feasible reform at the same public cost. Record who finances the transition, who holds decision rights and how a household can appeal. Include people outside formal employment in the sample.</p>
 <h3>Measure the distribution</h3>
 <p>For each household, add earnings, transfers and capital income. Subtract taxes and the local cost of a consistent basket of essentials. Count a free service by the expense it actually replaces. Report the median, the bottom tenth and the fraction of households worse off. Track waiting time and autonomy separately.</p>
 <h3>Test a combination</h3>
 <p>Suppose a town has $12 million a year in automation dividends and 10,000 residents. An equal payout is $100 per person per month. Directing half to transit leaves $50 in cash. A rider who saves $80 gains $30 relative to cash alone. A resident beyond the last stop loses $50. Would you extend the route, issue mobility credits or keep the cash?</p>
 <h3>Publish the conditions for failure</h3>
 <p>Before a pilot, specify outcomes, comparison groups and stop rules. Compare changes over time only after checking that earlier trends were similar. Report uncertainty and spillovers into nearby areas. Stress-test lower revenues and higher energy prices. Publish dissent alongside the findings. These are proposed studies. All numerical scenarios here are illustrative.</p>
 </article>
 <aside><small>Reading list / Evidence</small>
 <h3>Four starting points</h3>
 <a href="https://www.nber.org/papers/w25684">Automation and New Tasks ↗</a><p>Acemoglu and Restrepo explain how technology can both displace labor and create tasks for people. This is the strongest challenge to our premise.</p>
 <a href="https://www.nber.org/papers/w24312">The Alaska Permanent Fund ↗</a><p>Jones and Marinescu found no overall employment decline from Alaska’s dividend, alongside a rise in part-time work.</p>
 <a href="https://www.nber.org/papers/w32719">Guaranteed income in two states ↗</a><p>A randomized US study found a reduction in paid work. Payment size, duration and recipients differ from Alaska. Neither study simulates a fully automated economy.</p>
 <a href="https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/">Beyond Markets and States ↗</a><p>Elinor Ostrom’s work on shared resources asks how communities design and enforce their own rules. Consider which rights a digital commons would need.</p></aside></div></section>
 <section className="dark" id="forum"><small><i/> 04 &nbsp; / &nbsp; Open forum</small><h2>Who gets a say?</h2>
 <p>A worker, a tenant and a shareholder may judge the same policy very differently. An open record lets each point out costs the others miss. Bring a model, a counterexample or a problem from your community.</p>
 <p>Join a public conversation about a model, or send a private proposal to the research team. You can participate without an account.</p>
 <div className="actions"><Proposal/><a className="line" href="/forum">Read discussions →</a><a className="line" href={discord}>Join Discord ↗</a></div>
 <p>Our animated stories are out now. <a className="booklink" href={youtube} target="_blank" rel="noopener noreferrer">Watch them on YouTube ↗</a> Visual explainers on Instagram and a podcast with economists, workers and community organizers are planned.</p>
 </section><footer><Brand/><a href={youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a><a href="#top">Back to top ↑</a></footer>
 </main>
}
