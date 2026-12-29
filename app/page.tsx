import {Reveal} from './reveal'
import {Lab} from './lab'
import {topics,discord,comparisons} from './library'
import {Proposal} from './proposal'
const mission='If machines can do the work, who gets to live well? We believe everyone deserves a voice in deciding who owns the technology and how we share what it produces.'
function Brand(){return <a className="brand" href="#top"><img src="/icon.svg" width="35" height="35" alt=""/>Apresism</a>}
export default function Home(){
 return <main id="top"><Reveal/>
 <header><Brand/><nav><a href="#mission">Mission</a><a href="#thesis">The thesis</a><a href="#models">Models</a><a href="#research">Research</a><a href="/rankings">Rankings</a></nav><a className="outline" href="/forum">Open forum <span>↗</span></a></header>
 <section className="hero">
 <div className="art"><img fetchPriority="high" src="/commons.webp" alt="A classical marble head rising from a city of factories against a vermilion sun"/></div>
 <div className="copy">
 <small><i/> Independent nonprofit think tank</small>
 <h1><span>What comes</span><span>after</span><span><em>capitalism?</em></span></h1>
 <p>Apresism studies how we could share wealth, power and purpose when AI can do most of the work.</p>
 <div className="actions"><a className="solid" href="#thesis">Read the thesis <span>↓</span></a><a className="line" href="#models">Explore models ↗</a></div>
 </div></section>
 <section id="mission" className="dark">
 <small><i/> Our mission</small>
 <h2>{mission.split(' ').map((word,i)=><span key={i} style={{animationRangeStart:'entry '+(5+i*1.3)+'%',animationRangeEnd:'entry '+(22+i*1.3)+'%'}}>{word} </span>)}</h2>
 <p>Apresism is our name for the search for an economic system after capitalism. We compare alternatives, expose their costs and invite the people affected to challenge our conclusions.</p>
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
 <p>Explore public policies, research and imagined economies. Fiction lets us question assumptions. It cannot tell us whether a system works in practice. Each review separates the source from our assessment and proposed experiment.</p><a className="line" href="/rankings">Compare models and vote →</a><p className="jumps"><a href="#half-tax">Half Tax 2.0 ↓</a> &nbsp; <a href="#star-trek">Explore fiction ↓</a> &nbsp; <a href="#job-guarantee">New policies and research ↓</a></p>
 {/* Keep every case accessible directly from the library index. */}
 <h3 id="systems">Economic systems and case studies</h3>
 <p>Use these comparisons to test a proposal against an existing economy or a political theory. Each case highlights one institutional choice.</p>
 <p className="jumps" style={{display:'flex',flexWrap:'wrap',gap:'0.6rem 1.2rem'}}>{comparisons.map(c=><a key={c.slug} href={'#'+c.slug}>{c.name} ↓</a>)}</p>
 {topics.map(({name,question,parts,author,refs,slug},i)=><details key={name} id={slug}><summary><small>{String(i+1).padStart(2,'0')}</small><span>{name}{author&&<small className="by">{author}</small>}</span></summary><div className="inside"><h3>{question}</h3>{parts.map((part,j)=><p key={j}><b>{[author?'Source summary':'Mechanism','Potential benefit','Failure mode','Proposed test'][j]}</b>{part}</p>)}</div>
 <div className="refs"><small>References</small>{refs.map(([title,url,note])=><p key={url}><a href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a>{note}</p>)}<a className="line" href={"/forum/"+slug}>Discuss this model →</a></div></details>)}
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
 <p>Planned editions include YouTube tutorials, visual explainers on Instagram and a podcast with economists, workers and community organizers.</p>
 </section><footer><Brand/><a href="#top">Back to top ↑</a></footer>
 </main>
}
