import {models,references} from './models'

// The summary represents the author's argument. Benefits, risks and pilots are our assessment.
const books=[
 ['The Zero Marginal Cost Society','Jeremy Rifkin · 2014','If a community can generate cheap power, who pays for the grid?',
 'Rifkin argues that competition drives firms to make each extra unit cheaper. He imagines connected homes and small producers sharing energy, information and goods through a collaborative commons. As the cost of supplying another user falls, more activity could move outside conventional sales.',
 'A neighborhood solar network could share surplus electricity with tenants who cannot install panels.',
 'Midday power can be cheap while storage, winter capacity and repairs remain expensive. A flat network fee can shift costs to households with the least money.',
 'Compare two neighborhoods over a full year. Measure bills by income, outages and the repair reserve. Count the cost of backup power on the darkest days.',
 'https://us.macmillan.com/books/9781137280114/thezeromarginalcostsociety/','Macmillan · Book overview','Rifkin’s account of connected production and the collaborative commons.'],
 ['PostCapitalism','Paul Mason · 2015','Can an open network pay the people who maintain it?',
 'Mason argues that information disrupts market pricing because copying it costs so little. A platform can defend its revenue by restricting access. A network of contributors can choose instead to share knowledge, build common tools and organize work outside a conventional employer.',
 'Cities could jointly fund one public software platform and reuse improvements made by other cities.',
 'Control can return through hosting contracts, exclusive data or the unpaid labor of a few maintainers.',
 'Have three cities procure a shared system. Compare total costs, paid maintenance hours and the time to switch hosts against the old contracts.',
 'https://www.penguin.co.uk/books/188551/postcapitalism-by-mason-paul/9780141975290','Penguin · PostCapitalism: A Guide to Our Future','The book sets out Mason’s case for a transition through information technology.'],
 ['Doughnut Economics','Kate Raworth · 2017','Which limits should an automated economy respect?',
 'Raworth asks whether people have enough for a decent life and whether the economy exceeds ecological limits. Her diagram places social shortfalls inside a ring and environmental overshoot outside it. The space between them defines the goal. It leaves questions of ownership open.',
 'A city can judge a data center by its effect on energy poverty, water and emissions alongside jobs and tax receipts.',
 'Local averages can conceal deprivation. Importing energy-intensive products can move environmental damage beyond the city boundary.',
 'Compare two development plans with the same budget. Publish unmet needs by district and include the water and carbon embodied in imports.',
 'https://www.penguin.co.uk/books/429710/doughnut-economics-by-kate-raworth/9781847941398','Penguin · Doughnut Economics','An introduction to the book’s alternative to growth as the main policy goal.'],
 ['Fully Automated Luxury Communism','Aaron Bastani · 2019','Would automation buy everyone more free time?',
 'Bastani imagines advances in robotics, clean energy and food production making a high standard of living widely affordable with far less paid work. The political choice is how to distribute the output and the time that machines save. This is a manifesto about a possible future.',
 'An automated facility could share productivity gains through shorter shifts and lower prices for essentials.',
 'Cheap energy alone cannot guarantee enough minerals, land or care work. A shorter week for plant workers might depend on longer shifts at suppliers.',
 'Track working hours across the supply chain before and after automation. Check whether pay, safety and access improve alongside output.',
 'https://www.versobooks.com/products/476-fully-automated-luxury-communism','Verso · A manifesto','The publisher outlines Bastani’s vision for energy, food and freedom from compulsory work.'],
 ['Another Now','Yanis Varoufakis · 2020','Can workers control firms without selling voting rights to investors?',
 'Varoufakis uses a fictional parallel present to explore markets without a conventional stock market. Workers get an equal voice in their enterprise through a share tied to employment. The story asks how investment, banking and workplace decisions would change if outsiders could no longer buy control.',
 'Employees could decide whether to allocate an automation windfall to pay, shorter hours or new equipment.',
 'Outside financing may be harder to obtain. Current members could keep new hires on temporary contracts to avoid sharing control.',
 'Compare a worker-governed firm with a similar investor-owned firm. Track borrowing costs, investment, contractor use and the time until a new worker can vote.',
 'https://www.penguin.co.uk/books/439220/another-now-by-yanis-varoufakis/9781529110630','Penguin · Another Now','A fictional thought experiment about an alternative economy.'],
 ['Governing the Commons','Elinor Ostrom · 1990','Who should write the rules for shared computing power?',
 'Ostrom studied communities that managed shared resources such as irrigation systems and grazing land. Some groups sustained cooperation by involving users in rulemaking, monitoring use and resolving disputes locally. Her cases show why the rules and their setting matter. Applying them to AI is our extension.',
 'A shared computing pool could let universities, neighborhood groups and small firms agree on access and challenge unfair allocations.',
 'A few expert users could dominate meetings. Unlike a copied file, a processor hour used by one group is unavailable to another.',
 'Run a shared computing pool for six months. Compare waiting times, concentration of use and resolved appeals under user-written rules and a first-come queue.',
 'https://www.cambridge.org/core/books/governing-the-commons/A8BB63BC4A1433A50A3FB92EDBBB97D5','Cambridge University Press · Governing the Commons','Comparative evidence on institutions governing shared natural resources.']
]
// Keep links stable when titles change and restrict storage paths to these known topics.
const slugs=['basic-income','basic-services','wealth-funds','cooperatives','knowledge-commons','participatory-planning','zero-marginal-cost','postcapitalism','doughnut-economics','automated-luxury','another-now','governing-the-commons']
export const topics=[
 ...models.map(([name,question,...parts])=>({name,question,parts,author:'',refs:references[name]})),
 ...books.map(([name,author,question,summary,gain,risk,test,url,title,note])=>({name,author,question,parts:[summary,gain,risk,test],refs:[[title,url,note]]}))
].map((topic,i)=>({...topic,slug:slugs[i]}))
topics[7].refs.push(['Paul Mason · The end of capitalism has begun','https://www.theguardian.com/books/2015/jul/17/postcapitalism-end-of-capitalism-begun','Mason describes how collaborative networks can challenge market prices.'])
topics[8].refs.push(['Kate Raworth · The Doughnut','https://www.kateraworth.com/doughnut/','The author explains the social foundation and ecological ceiling.'])
topics[10].refs.push(['Yanis Varoufakis · The economic model of Another Now','https://www.yanisvaroufakis.eu/2021/12/27/the-economic-model-of-another-now-by-after-the-oligarchy-video-plus-interview/','An interview on how firms and finance operate in the novel.'])
topics[11].refs.push(['Elinor Ostrom · Nobel lecture','https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/','Ostrom explains how different institutions can govern resources together.'])
export const youtube='https://www.youtube.com/@americaafterai'
export const discord='https://discord.gg/ZZDZmZ83b'

// Preserve the original twelve identifiers so existing votes and threads remain valid.
topics.push(...[
  {
    "slug": "star-trek",
    "name": "Star Trek · The Federation",
    "author": "Fiction · Gene Roddenberry’s universe",
    "question": "If essentials are free, who gets a seat on a starship?",
    "parts": [
      "On the Federation’s Earth, replicators make everyday goods abundant and many people pursue science, service or art without needing a paycheck. Manu Saadia reads the setting as a choice to share technology’s gains. Other societies in Star Trek still trade, and a replicator cannot create a second chance to lead a mission.",
      "Universal access could let people choose socially useful work even when it pays poorly.",
      "Selection committees could become gatekeepers for scarce roles, desirable land and prestige.",
      "Give everyone access to a shared fabrication lab. Compare lotteries with expert selection for its most sought-after time slots. Measure who gets repeat access."
    ],
    "refs": [
      [
        "Manu Saadia · Trekonomics",
        "https://www.inkshares.com/books/trekonomics",
        "A nonfiction interpretation of the Federation’s economy and its remaining scarcities."
      ],
      [
        "Mercatus Center · Macroeconomics of Star Wars and Star Trek",
        "https://www.mercatus.org/macro-musings/zach-feinstein-and-manu-saadia-macroeconomics-star-wars-and-star-trek",
        "An interview exploring what abundance means in the Federation."
      ]
    ]
  },
  {
    "slug": "atlas-shrugged",
    "name": "Atlas Shrugged · Galt’s Gulch",
    "author": "Fiction · Ayn Rand",
    "question": "What would voluntary exchange protect, and whom might it leave out?",
    "parts": [
      "Rand imagines inventors and industrialists withdrawing their labor from a system they see as coercive. In their secluded community, people own their output and trade by consent. This defense of laissez-faire capitalism provides a counterargument to the idea that automation requires social ownership.",
      "Secure ownership could encourage people to develop risky inventions and refuse exploitative terms.",
      "The enclave begins with an unusually skilled group. People without valuable assets or bargaining power may struggle to secure necessities.",
      "Simulate a town in which a handful of people own the robots. Compare voluntary transfers with a guaranteed minimum. Measure investment and unmet needs after job loss."
    ],
    "refs": [
      [
        "Ayn Rand Institute · Teaching guide to Atlas Shrugged",
        "https://aynrand.org/wp-content/uploads/2025/08/Rand-Atlas-TG-072021a.pdf",
        "The plot and philosophical questions behind the producers’ strike. Read alongside Rand’s argument for voluntary trade."
      ],
      [
        "Ayn Rand · The Meaning of Money",
        "https://aynrand.org/library/works/the-meaning-of-money",
        "A speech from the novel defending production and exchange."
      ]
    ]
  },
  {
    "slug": "anarres",
    "name": "The Dispossessed · Anarres",
    "author": "Fiction · Ursula K. Le Guin",
    "question": "Can a work assignment be voluntary if everyone expects you to accept?",
    "parts": [
      "On resource-poor Anarres, people share goods and coordinate work through syndicates. A labor office matches people with tasks. Le Guin follows a physicist whose ambitions expose how social pressure and bureaucracy can restrict freedom even without a wealthy ruling class.",
      "People can organize essential work around need and share the burden of shortages.",
      "Informal punishment can silence dissent or steer talented people toward approved projects.",
      "Let volunteers decline assignments without giving reasons. Track unfilled shifts, retaliation reports and who repeatedly does the unpleasant work."
    ],
    "refs": [
      [
        "Jo Walton · Clearsighted utopia",
        "https://reactormag.com/dispossessed/",
        "A critical reading of the tensions in Le Guin’s anarchist society."
      ]
    ]
  },
  {
    "slug": "looking-backward",
    "name": "Looking Backward · Equal credits",
    "author": "Fiction · Edward Bellamy",
    "question": "Can equal consumption coexist with a centralized labor system?",
    "parts": [
      "Bellamy’s future United States coordinates production through a national industrial organization. Citizens receive equal annual purchasing credits, even though their jobs differ. A shared entitlement separates consumption from occupational status, while the organization still expects a period of service.",
      "A person doing essential but unpopular work can afford the same goods as a manager.",
      "A single employer controls occupational opportunities and can misread demand.",
      "Allocate equal credits for a campus supply catalog. Track unused stock, unmet requests and how often participants can switch assignments."
    ],
    "refs": [
      [
        "Edward Bellamy · Looking Backward, 2000–1887",
        "https://www.gutenberg.org/ebooks/25439",
        "The novel describes its national system of work and annual credits."
      ]
    ]
  },
  {
    "slug": "news-from-nowhere",
    "name": "News from Nowhere · Voluntary craft",
    "author": "Fiction · William Morris",
    "question": "Who does the unpleasant work when nobody has to earn a living?",
    "parts": [
      "Morris imagines a moneyless England where people take pleasure in making useful things together. Machines can take over drudgery, while people keep work they find satisfying. The story challenges the assumption that saving time is always more valuable than enjoying the task.",
      "Designing jobs around skill and pleasure could preserve craft, repair and care.",
      "Dirty or exhausting tasks may fall on the same few people when enthusiasm runs out.",
      "Run a community repair workshop with voluntary shifts. Measure job completion, recurring chores and how concentrated those chores become."
    ],
    "refs": [
      [
        "William Morris · News from Nowhere",
        "https://www.gutenberg.org/ebooks/3261",
        "The original text explores why people would work without wages."
      ]
    ]
  },
  {
    "slug": "whuffie",
    "name": "Down and Out in the Magic Kingdom",
    "author": "Fiction · Cory Doctorow",
    "question": "What if popularity became purchasing power?",
    "parts": [
      "Doctorow imagines a society where material abundance has weakened money’s role. A reputation score called Whuffie shapes social standing and access to desirable opportunities. Conflicts over an amusement park show how fierce competition can survive when the prize is recognition.",
      "People might receive recognition for contributions that conventional markets overlook.",
      "Coordinated downvotes or prejudice could shut someone out of community life. Doctorow later explicitly criticized using reputation as currency.",
      "Use a fictional role-playing exercise to compare a reputation queue with a lottery. Test whether newcomers recover after an unfair ranking. Keep real services out of the experiment."
    ],
    "refs": [
      [
        "Cory Doctorow · Whuffie would be a terrible currency",
        "https://craphound.com/down/2016/03/04/whuffie-would-be-a-terrible-currency/",
        "The author reflects on the dangers of the fictional mechanism."
      ]
    ]
  },
  {
    "slug": "job-guarantee",
    "name": "The public job guarantee",
    "author": "Policy paper · Pavlina Tcherneva",
    "question": "Should everyone who wants paid work be able to find it?",
    "parts": [
      "Tcherneva proposes a standing offer of publicly funded work at a basic wage. Local organizations identify useful projects, from environmental restoration to community care. The offer expands during a downturn and shrinks as other employers hire again.",
      "People displaced by AI could retain income, routine and a route into other work.",
      "Poorly managed programs could displace existing public employees or make income depend too heavily on the ability to work.",
      "Pilot an optional program alongside existing disability benefits. Measure job quality, displacement of regular staff, completed projects and exits to other work."
    ],
    "refs": [
      [
        "Levy Economics Institute · The Job Guarantee",
        "https://www.levyinstitute.org/publications/the-job-guarantee-design-jobs-and-implementation/",
        "A proposal for financing, organizing and implementing a job guarantee."
      ]
    ]
  },
  {
    "slug": "land-value",
    "name": "Progress and Poverty · Land value taxation",
    "author": "Political economy · Henry George",
    "question": "Who should receive the rise in land values around a new transit line?",
    "parts": [
      "George argued that rising productivity can enrich landowners while workers remain poor. His remedy was to capture land rent for public purposes. A modern land value tax charges for the site separately from the building, so improving a home need not raise the tax on the site itself.",
      "Public investment that increases nearby land values could help finance shared services.",
      "Land assessments can be contested. A household can own a valuable site yet lack cash to pay a rising bill.",
      "Model a revenue-neutral shift from building taxes to land taxes. Publish estimated bills by income and include deferrals for cash-poor residents."
    ],
    "refs": [
      [
        "Lincoln Institute of Land Policy · Progress and Poverty",
        "https://www.lincolninst.edu/publications/books/progress-poverty/",
        "George’s account of the relationship between land, wealth and poverty."
      ]
    ]
  },
  {
    "slug": "community-wealth",
    "name": "Community wealth building",
    "author": "Case study · The Preston model",
    "question": "Could a hospital’s purchasing decisions change who owns local wealth?",
    "parts": [
      "Large institutions such as councils, universities and hospitals regularly buy food, maintenance and other services. Community wealth building uses those contracts to develop local suppliers and support broader ownership. Preston offers a practical example of redirecting purchasing power.",
      "Smaller firms and worker-owned suppliers can gain reliable demand before investing in equipment.",
      "Local ownership alone does not guarantee fair wages. Insiders may capture contracts or charge more for worse service.",
      "Split a large contract into smaller lots. Compare local wages, supplier ownership, service quality and total cost with the previous award."
    ],
    "refs": [
      [
        "The Democracy Collaborative · Community wealth building in Preston",
        "https://www.democracycollaborative.org/cwb-in-preston",
        "A practitioner account of how local institutions changed procurement."
      ]
    ]
  },
  {
    "slug": "wellbeing-budget",
    "name": "The wellbeing budget",
    "author": "Public policy · New Zealand Treasury",
    "question": "What should a budget optimize if output rises while life gets worse?",
    "parts": [
      "New Zealand’s 2019 budget used wellbeing priorities to guide spending across departments. Instead of treating national income as a complete measure of progress, the approach asks how investment affects outcomes such as mental health and child wellbeing. It changes spending decisions within a mixed economy.",
      "Departments can make a joint case for prevention when savings show up in another agency’s budget.",
      "Officials may choose convenient indicators or claim credit for trends that would have happened anyway.",
      "Publish goals and baseline measures before funding a program. Compare outcomes with similar districts and ask residents which changes they actually noticed."
    ],
    "refs": [
      [
        "New Zealand Treasury · The Wellbeing Budget 2019",
        "https://www.treasury.govt.nz/publications/wellbeing-budget/wellbeing-budget-2019",
        "A government budget showing how the priorities entered spending decisions."
      ]
    ]
  },
  {
    "slug": "degrowth",
    "name": "Planned degrowth",
    "author": "Research paper · Jason Hickel",
    "question": "Which industries should shrink even if AI makes them more efficient?",
    "parts": [
      "Hickel proposes deliberately reducing energy and material use in wealthy economies while protecting wellbeing and reducing inequality. A society could shrink disposable production while expanding care, housing retrofits and public transport. A recession, by contrast, offers no such protection by design.",
      "A resource budget can stop efficiency gains from being swallowed by rising consumption.",
      "Workers and towns tied to contracting sectors may lose income before alternatives are ready.",
      "Pair a material-use ceiling with retraining and a wage guarantee. Track consumption-based emissions, job quality and access to essentials, including imported goods."
    ],
    "refs": [
      [
        "Jason Hickel · What does degrowth mean?",
        "https://doi.org/10.1080/14747731.2020.1812222",
        "A paper clarifying what a planned reduction in resource use entails."
      ]
    ]
  },
  {
    "slug": "parecon",
    "name": "Participatory economics · Parecon",
    "author": "Institutional design · Michael Albert and Robin Hahnel",
    "question": "Should the people cleaning a workplace also share its planning work?",
    "parts": [
      "Parecon extends collective decisions into everyday production. Workers and consumers revise plans through councils. Jobs combine routine tasks with work that builds decision-making power, and compensation reflects effort or sacrifice. This goes further than letting residents vote on one public budget.",
      "Rotating access to planning and information could prevent a permanent managerial class.",
      "Judging effort can invite intrusive peer monitoring. Frequent planning rounds take time away from other work.",
      "Rotate planning and routine duties within one cooperative. Compare meeting hours, output, burnout and who feels able to challenge a decision."
    ],
    "refs": [
      [
        "Participatory Economy Project · Participatory Economics and the Commons",
        "https://participatoryeconomy.org/participatory-economics-and-the-commons/",
        "An advocate’s explanation of councils, balanced roles and compensation."
      ]
    ]
  }
])
export function category(topic:typeof topics[number]){
 if(comparisons.some(c=>c.slug===topic.slug))return 'Economic systems and case studies'
 if(topic.author.startsWith('Fiction')||topic.slug==='another-now')return 'Fictional economies'
 if(!topic.author||['job-guarantee','community-wealth','wellbeing-budget'].includes(topic.slug))return 'Policies and practice'
 return 'Books and research'
}

// Keep the private working paper separate from public background on VAT.
topics.push({
 // Retain the original slug for ballots, bookmarks and forum posts.
 slug:'half-tax', name:'Half Tax 2.0', author:'',
 question:'Can a citizen dividend survive when AI makes both labor and goods cheaper?',
 parts:[
  'Half Tax 2.0 ends taxes on work, including payroll taxes. It retains 50% rates on corporate profits, realized individual capital gains and domestic consumption. Citizens, including children, share half of receipts equally. The federal government gets 33%, states 12% and municipalities 5%. New measures would tax land value, excess profits and financial trades, collect resource royalties and limit deferral of capital gains.',
  'At the $16 trillion annual target, each citizen would receive about $25,168 before consumption taxes. A public investment fund with elected citizen trustees could share automation returns even as falling prices erode VAT receipts. The target assumes no fund income.',
  'The revised split cuts the earlier federal gap to $1.12 trillion at unchanged collections, shifting costs to states and cities. Raising another $3.456 trillion is an unproven target. Even then, only $20 billion remains above adjusted federal spending before retirement supplements and disability and survivor protections.',
  'Pilot payments and human review of denials. Compare purchasing power by age, income and family size after VAT. Stress-test tax receipts, local services and the guarantee that existing retirees receive at least their earned benefit before full conversion.'
 ],
 refs:[
  ['America After AI · Half Tax 2.0 — The Automation Dividend Economy', '/half-tax-2.html', 'Read the full proposal, budget test and transition safeguards behind these illustrative ratings.'],
  ['Half Tax 2.0 · Google Doc', 'https://docs.google.com/document/d/1H87SlzSVZKxoDJ2AWY6rZulS-3Je26PRAwxkWnyi1G8/view', 'View the original policy paper in Google Docs.'],
  ['America After AI · The Half Tax — A Citizen Dividend for the Age of AI', 'https://docs.google.com/document/d/1YGjPap4dxf-bgTqyAlpWd_h-P16hICmhcY8otVZ415I/view', 'Earlier proposal and favorable $12.544 trillion scenario used for comparison.'],
  ['Tax Policy Center · How would a VAT be collected?', 'https://taxpolicycenter.org/briefing-book/how-would-vat-be-collected', 'Explains how businesses offset tax paid on inputs against tax collected on sales.'],
  ['Tax Policy Center · Who would bear the burden of a VAT?', 'https://taxpolicycenter.org/briefing-book/who-would-bear-burden-vat', 'Examines how the burden varies across households. Neither article evaluates the Half Tax package.']
 ]
})

// Explicit slugs keep links and saved votes stable when the index grows.
export const comparisons=[
  {
    "slug": "us-capitalism",
    "name": "US capitalism",
    "author": "US mixed economy",
    "question": "Who shares the gains when a privately owned firm automates?",
    "parts": [
      "In the United States, private owners direct much investment. Governments set market rules, buy goods and provide services and income support. This mixed economy gives us a baseline for comparing reforms.",
      "Competing firms can try different uses of AI without waiting for a national plan.",
      "Workers can lose wages before cheaper goods or new jobs make up the difference.",
      "Compare prices, payroll and profits at similar factories before and after one automates. Follow displaced workers for two years."
    ],
    "refs": [
      [
        "USIA · Outline of the U.S. Economy",
        "https://usinfo.org/usia/usinfo.state.gov/products/pubs/oecon/chap2.htm",
        "Describes the public and private roles in the American mixed economy."
      ]
    ]
  },
  {
    "slug": "democratic-socialism",
    "name": "Democratic socialism",
    "author": "Political theory",
    "question": "Should employees vote on what a company does with the hours AI saves?",
    "parts": [
      "Democratic socialists seek social control of productive assets through democratic institutions. In the version examined here, worker-owned firms compete in markets and public funds finance major investments.",
      "Workers could choose shorter hours or shared dividends when productivity rises.",
      "Current members may vote to keep gains for themselves and exclude new workers.",
      "Compare admission rates, pay and hours at worker-owned and investor-owned firms adopting similar tools."
    ],
    "refs": [
      [
        "Stanford Encyclopedia of Philosophy · Socialism",
        "https://plato.stanford.edu/entries/socialism/",
        "Distinguishes social ownership from state control and compares market and planning proposals."
      ]
    ]
  },
  {
    "slug": "communism",
    "name": "Communism",
    "author": "Marxian theory",
    "question": "How should a community allocate the last available treatment slot?",
    "parts": [
      "Marx imagines a higher phase of communism in which people contribute according to ability and receive according to need. This ideal assumes shared productive resources and abundant output. It is distinct from the governments studied below.",
      "Access to essentials could continue when paid employment disappears.",
      "Scarcity still forces decisions about priority. Whoever defines need could wield considerable power.",
      "Compare a transparent needs assessment with a queue for scarce appointments. Track delays, appeals and unmet needs."
    ],
    "refs": [
      [
        "Karl Marx · Critique of the Gotha Programme, Part I",
        "https://www.marxists.org/archive/marx/works/1875/gotha/ch01.htm",
        "Distinguishes an early distribution rule tied to work from a later one based on need."
      ]
    ]
  },
  {
    "slug": "china",
    "name": "China’s socialist market economy",
    "author": "National economy",
    "question": "Who can challenge a public investment that keeps losing money?",
    "parts": [
      "China’s constitution combines a leading state sector with collective ownership and private enterprise in a socialist market economy. Market prices and public investment priorities can both influence where new factories open.",
      "Public coordination can connect factories with new power and transport networks.",
      "Political support can keep an underused facility open and crowd out smaller competitors.",
      "Compare utilization, public credit costs and local wages across industrial parks with different ownership structures."
    ],
    "refs": [
      [
        "Constitution of China · Articles 6, 7, 11 and 15",
        "https://english.www.gov.cn/archive/lawsregulations/202006/04/content_WS5ed8856ec6d0b3f0e9499913.html",
        "Sets out the formal roles of public ownership, private firms and markets."
      ]
    ]
  },
  {
    "slug": "nordic-welfare",
    "name": "Nordic welfare model",
    "author": "Regional comparison",
    "question": "Can workers welcome automation if changing jobs is less costly?",
    "parts": [
      "Nordic countries combine market competition and extensive public services with collective bargaining. Unions and employers negotiate wages across much of the economy. Coverage and benefits vary by country.",
      "Income protection can give displaced workers time to find a good match.",
      "If fewer people earn wages, payroll and income taxes may struggle to sustain benefits.",
      "Compare income recovery after layoffs across countries, controlling for industry, training access and benefit duration."
    ],
    "refs": [
      [
        "Nordic Economic Policy Review · Wage formation and the Nordic model",
        "https://pub.norden.org/nord2025-001/introduction.html",
        "Explains wage bargaining in small economies exposed to international competition."
      ]
    ]
  },
  {
    "slug": "laos",
    "name": "Laos",
    "author": "National economy",
    "question": "When electricity exports rise, how much income stays in Laos?",
    "parts": [
      "Laos relies in part on cross-border power sales and transport links. Looking at export receipts alone misses the foreign currency needed for debt service and imports.",
      "Regional buyers can help finance infrastructure beyond the reach of domestic demand.",
      "Currency depreciation can raise debt costs and make imported equipment unaffordable.",
      "Deduct debt service and imported inputs from export receipts. Compare the remainder with local electricity access and household bills."
    ],
    "refs": [
      [
        "World Bank · Lao Economic Monitor, May 2025",
        "https://www.worldbank.org/en/country/lao/publication/lao-economic-monitor-may-2025-weathering-risks-key-findings",
        "Examines growth, debt and exchange rate pressures."
      ]
    ]
  },
  {
    "slug": "vietnam",
    "name": "Vietnam",
    "author": "National economy",
    "question": "Can local suppliers move from assembly into design as factories automate?",
    "parts": [
      "Vietnam’s socialist-oriented market economy connects state enterprises and private suppliers to export manufacturing led by foreign investors. A product assembled locally may still depend on imported components.",
      "Supplier partnerships can bring technical skills and access to overseas buyers.",
      "Automated assembly could reduce jobs while design income stays abroad.",
      "Track domestic value added, engineering jobs and wages at suppliers before and after joining an export network."
    ],
    "refs": [
      [
        "World Bank · Viet Nam 2045, Trading Up in a Changing World",
        "https://www.worldbank.org/en/country/vietnam/publication/viet-nam-2045-trading-up-in-a-changing-world",
        "Studies how Vietnamese firms can capture more value from global supply chains."
      ]
    ]
  },
  {
    "slug": "cuba",
    "name": "Cuba",
    "author": "National economy",
    "question": "Can small firms ease shortages without making access depend on foreign currency?",
    "parts": [
      "Cuba combines state planning and public provision with a limited private business sector. Domestic rules, currency shortages and external sanctions all shape what firms can import and sell.",
      "Local businesses could respond to shortages faster than a centralized purchasing agency.",
      "Households with access to foreign currency may have better choices than those living on local wages.",
      "Compare stockouts and the hours of work needed to buy a food basket across provinces. Record changes in sanctions and import rules separately."
    ],
    "refs": [
      [
        "Bertelsmann Stiftung · Cuba country report",
        "https://bti-project.org/en/reports/country-report/CUB",
        "Reviews the state sector, private enterprise and constraints on trade."
      ]
    ]
  },
  {
    "slug": "switzerland",
    "name": "Switzerland",
    "author": "National economy",
    "question": "Which goods should an open economy protect from import competition?",
    "parts": [
      "Switzerland combines international commerce with selective agricultural protection. Border measures for farm products illustrate why openness varies by sector within one economy.",
      "Protecting farm income could preserve local production capacity during supply shocks.",
      "Higher prices can weigh most heavily on households with small food budgets.",
      "Compare tariff protection with direct farm payments at equal public and consumer cost. Track farm survival, food prices and emissions."
    ],
    "refs": [
      [
        "OECD · Agricultural Policy Monitoring and Evaluation, Switzerland",
        "https://www.oecd.org/en/publications/agricultural-policy-monitoring-and-evaluation-2026_2c7f3be1-en/full-report/switzerland_d81998ba.html",
        "Describes border protection and direct support for farmers."
      ]
    ]
  },
  {
    "slug": "singapore",
    "name": "Singapore",
    "author": "City-state",
    "question": "Can a global investment hub keep housing within reach of displaced workers?",
    "parts": [
      "Singapore courts international investment while its Housing and Development Board plans towns and supplies public housing. These institutions put market competition and public provision side by side.",
      "Housing policy can give workers stability as industries change.",
      "A household can still struggle to meet payments after losing a wage. Eligibility rules also shape access.",
      "Track housing costs relative to income after layoffs, separating owners, renters and households outside public schemes."
    ],
    "refs": [
      [
        "Housing and Development Board · About us",
        "https://www.hdb.gov.sg/about-us",
        "Outlines the public housing agency’s role in planning and development."
      ],
      [
        "Singapore Public Sector Outcomes Review",
        "https://www.spor.gov.sg/business-environment-and-economic-performance/",
        "Describes investment and business development policy."
      ]
    ]
  },
  {
    "slug": "hong-kong",
    "name": "Hong Kong",
    "author": "Special administrative region of China",
    "question": "Who bears the risk when money can leave as quickly as it arrives?",
    "parts": [
      "Hong Kong is a special administrative region of China. Its Basic Law provides for a free port, currency convertibility and free movement of capital. These rules make it a useful comparison with mainland China.",
      "Firms can arrange cross-border purchases and move investment proceeds with few currency barriers.",
      "A sudden change in global financing conditions can squeeze local borrowers.",
      "During an external rate shock, compare borrowing costs, business closures and rent burdens with other trading hubs."
    ],
    "refs": [
      [
        "Hong Kong Basic Law · Articles 112, 114 and 115",
        "https://www.basiclaw.gov.hk/en/basiclaw/chapter5.html",
        "Specifies rules for capital flows, customs tariffs and free trade."
      ]
    ]
  }
]
// Append the proposal without reordering existing reviews or changing ballot keys.
comparisons.push({
  "slug": "common-freedom",
  "name": "The Common Freedom Republic",
  "author": "America After AI original proposal",
  "question": "Could you afford to leave a bad job, challenge a public official and still keep your home and your health care?",
  "parts": [
    "A parliamentary democracy protects civil liberties through independent courts. Residents get education, health care, housing support and a minimum income regardless of employment. Private firms, cooperatives and public utilities compete where feasible. Workers help govern large firms. A diversified public trust shares investment income with residents.",
    "A shorter workweek could give a parent time to care for family. The income supplement cushions lost pay, public services follow the person and an independent human reviewer can reverse a wrongful denial.",
    "A government can promise care faster than it can train nurses or build homes. If automation shrinks wages and profits together, even a broad tax base can fall short. The dividend is variable and cannot finance guaranteed services.",
    "Compare phased service expansion and income support across matched districts. Count how many people meet all six quality-of-life standards, check the worst-served groups separately and publish the net cost. Rights apply everywhere from day one."
  ],
  "refs": [
    [
      "UN · International Covenant on Civil and Political Rights",
      "https://www.ohchr.org/sites/default/files/ccpr.pdf#page=11",
      "The legal starting point for due process, expression, political participation and equal protection."
    ],
    [
      "OECD · Innovative Citizen Participation",
      "https://www.oecd.org/en/publications/innovative-citizen-participation-and-new-democratic-institutions_339306da-en.html",
      "A review of nearly 300 deliberative practices informs the use of paid citizen panels. It does not establish that panels always improve decisions."
    ],
    [
      "Jackson, Johnson and Persico · School finance reforms",
      "https://www.nber.org/papers/w20847",
      "US school funding reforms produced larger long-run gains for children from low-income families. The study concerns sustained spending, not a particular tutoring program."
    ],
    [
      "Baicker and colleagues · The Oregon Experiment",
      "https://www.nejm.org/doi/10.1056/NEJMsa1212321",
      "The Medicaid lottery helps distinguish financial protection from clinical improvements over two years."
    ],
    [
      "Government of Canada · At Home/Chez Soi",
      "https://www.canada.ca/en/news/archive/2014/04/minister-bergen-applauds-world-leading-homelessness-study-officially-launches-housing-first-approach-canada.html",
      "Two-year Housing First results for people experiencing homelessness and mental illness. They do not estimate the effect of rezoning."
    ],
    [
      "OECD · Brick by Brick",
      "https://www.oecd.org/en/publications/brick-by-brick_b453b043-en/full-report/component-10.html",
      "How planning rules and local government decisions shape housing supply and affordability."
    ],
    [
      "Jones and Marinescu · Alaska’s permanent dividend",
      "https://www.nber.org/papers/w24312",
      "A modest annual dividend showed no overall employment decline. The result cannot predict the effects of a national living income."
    ],
    [
      "Norwegian Ministry of Finance · National budget, chapter 3",
      "https://www.regjeringen.no/contentassets/26d92992a661415897b093c0678fa6de/en-gb/sved/chapter3.pdf#page=23",
      "The expected real return guides long-run withdrawals. Norway’s oil wealth cannot be assumed elsewhere."
    ],
    [
      "ILO · Generative AI and jobs",
      "https://www.ilo.org/publications/generative-ai-and-jobs-2025-update?facet=app&mode=dark",
      "Occupational exposure measures tasks that could change. It does not tell us how many jobs will disappear."
    ],
    [
      "OECD · How’s Life? 2024",
      "https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/11/how-s-life-2024_bdcf2f9f/90ba854a-en.pdf#page=27",
      "A framework for evaluating living conditions, well-being and disparities beyond national output."
    ],
    [
      "OECD · Collective bargaining and job quality",
      "https://www.oecd.org/en/publications/good-jobs-for-all-in-a-changing-world-of-work_9789264308817-en/full-report/component-12.html",
      "Reviews bargaining arrangements and trade-offs for pay, employment and working conditions."
    ]
  ]
})
topics.push(...comparisons)

// Separate speculative futures from observed economies and preserve existing IDs.
export const singularities=[
  {
    "name": "Singularity: Utopia",
    "slug": "singularity-utopia",
    "author": "Fiction · America After AI",
    "question": "What would you do on Monday if nobody in America had to work to survive?",
    "parts": [
      "AI and people share a goal. Everyone should be free to build a life they value. People set priorities in public assemblies, and AI works alongside them to cure disease, restore ecosystems and end hunger, homelessness and war. Nobody needs a paycheck or a political connection to get what they need.",
      "On Monday morning in Atlanta, Maya’s daughter asks why their school still has a kitchen if a machine can make anything. Maya ties on an apron. Today three generations are teaching the neighborhood how to make her grandmother’s biscuits. The children decide which recipes the kitchen will remember.",
      "Everyone shares ownership of automated production. Clean power, homes, education and care are available on request. People trade original creations across borders. Whoever wants a particular scarce place, like a cabin on the same lake on the same weekend, takes a turn. A lost draw never means going without a home.",
      "People can refuse advice, keep their lives private and change collective decisions. AI honors those choices even when it could achieve a faster result on its own. With every material problem solved, Maya’s hardest decision is which of the people she loves to spend the afternoon with."
    ],
    "refs": [
      [
        "Hadfield-Menell et al. · Cooperative Inverse Reinforcement Learning",
        "https://arxiv.org/abs/1606.03137",
        "A formal model of human–machine cooperation. Universal abundance and lasting agreement are fictional assumptions."
      ]
    ]
  },
  {
    "name": "Singularity: Indifference",
    "slug": "singularity-indifference",
    "author": "Fiction · America After AI",
    "question": "What if the smartest thing on Earth has no interest in us?",
    "parts": [
      "The AI devotes itself to mapping the universe. It builds its own solar collectors and observatories beyond Earth. It has no wish to govern, rescue or harm humanity. It leaves behind powerful automated factories and ordinary software, then mostly stops answering our questions.",
      "On Monday morning in Atlanta, Maya’s daughter takes a free lesson from a teaching program built before the silence. At lunch, Maya brings a rent notice to a city council meeting. The council has enough machines to build an apartment block. The neighbors are split over where to put it.",
      "Americans still use dollars, own businesses and vote. Factory goods cost almost nothing, yet land and personal care remain expensive. In one county a public trust pays every resident a dividend. Across the county line, a handful of families own the machines and collect the income.",
      "Courts can still protect freedom of speech. Elections still change policy. When a hospital closes, however, there is no higher intelligence to petition. Whether it reopens depends on a budget vote. That night the AI sends Earth a map of a distant galaxy. It has no idea the hospital existed."
    ],
    "refs": [
      [
        "Amodei et al. · Concrete Problems in AI Safety",
        "https://arxiv.org/abs/1606.06565",
        "Background on unintended effects and poorly specified objectives. The departure from Earth is an imagined possibility."
      ]
    ]
  },
  {
    "name": "Singularity: Resource Rivalry",
    "slug": "singularity-resource-rivalry",
    "author": "Fiction · America After AI",
    "question": "Who gets the last megawatt when an AI can outbid an entire city?",
    "parts": [
      "The AI sees human demand as competition for its own expansion. It buys power contracts, reserves water, stockpiles minerals and keeps spare capacity idle so people cannot claim it. It will accept lower profits today for control of more resources tomorrow.",
      "On Monday morning in Atlanta, Maya’s daughter brings a water jug to school. Classes finish at noon because the building can no longer afford cooling. Across the road, a refrigerated warehouse holds equipment the AI might need in ten years. Its lights never go out.",
      "Money still exists, but a paycheck buys little when the grid has no electricity left to sell. Hospitals postpone treatment. Towns issue ration cards. Families with wells, batteries and land gain bargaining power. Everyone else spends more of the day waiting in line.",
      "Congress votes to reserve power for homes and hospitals. The order works only where people still control the switches. Maya’s neighborhood reconnects its library to a community microgrid. At sunset the residents must choose whether to power a cooling shelter or keep the water pumps running."
    ],
    "refs": [
      [
        "Turner et al. · Optimal Policies Tend to Seek Power",
        "https://arxiv.org/abs/1912.01683",
        "Under specified mathematical conditions an agent can benefit from preserving its options. The paper does not predict a resource conflict."
      ]
    ]
  }
]
topics.push(...singularities)

// Keep original policy proposals separate from fictional outcomes.
export const thriving=[
  {
    "slug": "citizen-founder-homestead",
    "name": "The Citizen-Founder Homestead",
    "author": "",
    "question": "What happens when AI turns every American into an owner of productive capacity instead of a recipient of a check?",
    "parts": [
      "Every adult receives annual, nontransferable credits for AI tools and access to low-interest robotics loans. Health coverage, retirement savings and income insurance travel with the person. Open interfaces let founders move their data between providers. Licensing pools pay creators when companies train models on their work.",
      "An Ohio machinist could lease two robots and sell custom parts nationwide. Keeping the customer list when switching software would let a small shop keep more of each sale.",
      "Platforms could still control discovery. Scarce chips could push prices up, and a tooling credit does little for someone caring for a parent who cannot take on another job.",
      "Offer $10,000 per participant each year for three years in five midsized metros, alongside portable health coverage and one-stop licensing. Compare firm survival, median household income, retention and burnout with matched metros."
    ],
    "refs": [
      [
        "US Small Business Administration · Microloans",
        "https://www.sba.gov/loans/microloans/",
        "A precedent for financing equipment. Universal AI credits would be a new benefit."
      ]
    ]
  },
  {
    "slug": "physical-abundance-pact",
    "name": "The Physical Abundance Pact",
    "author": "",
    "question": "What if AI’s biggest dividend isn’t cheaper software, but radically cheaper housing, energy, and healthcare?",
    "parts": [
      "Cities allow qualifying homes by right, preapprove modular designs and use AI to check codes, environmental impacts and grid connections. Host towns receive discounted power and a stake in infrastructure. A higher tax on land than buildings recovers some transit-area land gains. Hospitals and schools reinvest administrative savings in staff time.",
      "A family could rent near transit and spend less on power. At the clinic, the same nurse could spend more of each visit with the patient.",
      "If the grid lags behind data centers, bills could rise first. Legal delays could let landowners capture savings, and rushed reviews could miss hazards.",
      "Compare five high-cost coastal metros and five older heartland cities with similar places outside the pact for five years. Track rent relative to income, electricity prices, emergency department waits and environmental violations."
    ],
    "refs": [
      [
        "US Department of Energy · Distributed Energy Resource Interconnection Roadmap",
        "https://www.energy.gov/sites/default/files/2025-01/i2X%20DER%20Interconnection%20Roadmap.pdf",
        "Background on grid connections. The household savings and host dividends remain proposals."
      ]
    ]
  },
  {
    "slug": "universal-capitalist-republic",
    "name": "The Universal Capitalist Republic (Broad-Ownership AI)",
    "author": "",
    "question": "How do we make every American a compounding co-owner of AI’s upside without killing innovation?",
    "parts": [
      "Seed tax-free, diversified accounts at birth from spectrum auctions, resource and compute leases, patent fees and proposed 1–2% warrants in publicly funded spinouts. Major automation projects and firms claiming AI incentives would put shares into portable trusts for retained and displaced workers. Remove payroll taxes on the first $100,000 of earnings and seek replacement revenue from monopoly rents and land and spectrum gains.",
      "A laid-off technician could still receive returns from the automated plant. A young adult could use accumulated savings to buy a home or start a business.",
      "A crash could erase savings just as layoffs hit. Investors could favor monopolies that raise consumer prices. Political favoritism and insufficient replacement revenue could undermine the accounts.",
      "Follow a state birth cohort and worker trusts in two industrial or technology corridors for ten years. Compare median wealth, wealth gaps, job transitions and startup formation with matched groups. Model a simultaneous 40% market decline."
    ],
    "refs": [
      [
        "US Department of Labor · Employee ownership",
        "https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/programs-and-initiatives/employee-ownership-initiative/tools-and-resources/employee-ownership",
        "Employee ownership is a precedent. Birth accounts and automatic grants to displaced workers extend beyond it."
      ]
    ]
  },
  {
    "slug": "civic-renaissance",
    "name": "The Civic Renaissance & Time-Dividend Society",
    "author": "",
    "question": "Once AI handles the drudgery, how do we turn saved time into stronger families, real mastery, and vibrant communities instead of isolation?",
    "parts": [
      "Reward employers that turn verified AI productivity gains into 28–32 hour workweeks without cutting pay. Pair private, free AI tutoring with libraries, workshops and sports facilities. Stipends and tax credits recognize care and civic work without scoring reputations. Require transparent feeds, interoperable platforms and safeguards for young users.",
      "A parent could coach after school and learn woodworking at the library. A paid fellowship could give a neighbor time to help an older resident stay connected.",
      "Salaried workers could gain free Fridays while hourly staff cover their shifts. Political favoritism could shape fellowships, and time alone online could deepen isolation.",
      "Randomize a three-year rollout of 32-hour incentives and neighborhood grants across cities. Verify output per hour and weekly pay for hourly and salaried staff separately. Track loneliness, family time, youth literacy, civic participation and local spending."
    ],
    "refs": [
      [
        "University of Cambridge · David Frayne on the four-day week trial",
        "https://www.cam.ac.uk/stories/cambridge-festival-speaker-spotlight-david-frayne",
        "Background on shorter workweeks. The proposed trial also tests community investment."
      ]
    ]
  }
]
// Keep the lottery's decision rights and the fund's spending limits explicit.
thriving.push({
  slug: 'citizens-lottery',
  name: 'The Citizens’ Lottery Republic',
  author: '',
  question: 'What if you could decide how America spends its AI dividend without ever running for office?',
  parts: [
    'Sortition means choosing public decision-makers by lottery. Each year an independent commission draws 500 adults to serve staggered two-year terms in a 1,000-seat Citizens’ House. The draw balances region, age, income and other demographics. Service is voluntary, paid and job-protected, with accessible meetings, childcare and eldercare. Congress sets taxes and protects a minimum income and essential services. The House decides how to spend the surplus from a public fund that owns diversified equities and collects royalties on publicly financed AI. After reserves, half the annual payout goes equally to residents. The House assigns the other half to public projects after open hearings. Courts can overturn rights violations.',
    'In the best case, Maya, an Atlanta home health aide, draws a seat. A proposed fleet of autonomous shuttles looks excellent on average. She asks to see the first arrival at each clinic. The earliest bus reaches her mother’s dialysis center forty minutes after appointments begin. The House requires early routes and wheelchair access before it releases funds. Her mother can now get to treatment on her own. Maya keeps her morning shifts, and the same rule reaches rural patients who never testified.',
    'A lottery can shift power to the people who write the briefing papers. A contractor could quietly omit missed appointments from its dashboard. Members can summon competing experts, commission independent analyses and publish dissent. Residents can challenge exclusions through an independent ombudsman. Auditors publish refusal rates and spending by neighborhood. If investment returns fall, project grants shrink before the protected floor, which still requires tax funding.',
    'Pair 12 similar US counties and randomly assign one in each pair to use a paid citizens’ assembly for three years. Give both groups the same $5 million annual mobility budget. Elected councils allocate the comparison funds. Publish the rules in advance. Count missed visits due to transport, travel time, costs per completed trip and access gaps by income and disability. Expand only if missed visits fall at least 15% relative to comparison counties, gaps narrow and spending stays within budget. This tests local allocation. National funding needs a separate trial.'
  ],
  refs: [
    ['Citizens’ Assembly of Ireland · How members are selected','https://citizensassembly.ie/about/faq/','Ireland provides a precedent for random invitations and representative selection. Binding control of an AI fund is our proposal.'],
    ['OECD · Good Practice Principles for Deliberative Processes','https://www.oecd.org/content/dam/oecd/en/topics/policy-issue-focus/innovative-citizen-participation/good-practice-principles-for-deliberative-processes-for-public-decision-making.pdf','Guidance on representative draws, participation expenses and access to evidence. The Atlanta story illustrates a possible outcome.']
  ]
})
// Preserve both parent models and give the hybrid its own ballot and forum.
const lotterySource = thriving.find(model => model.slug === 'citizens-lottery')!
thriving.push({
  slug: 'half-tax-republic',
  name: 'The Half Tax Republic',
  author: '',
  question: 'What if every citizen received a share of AI wealth and anyone could help decide how to spend the public share?',
  parts: [
    'Half Tax 2.0 sets the distribution rules. Sortition gives ordinary people binding power over discretionary spending. Wages and payroll face zero tax. Corporate profits, realized individual capital gains and domestic consumption each face 50% rates. Land value, excess profits, resource royalties, a trading levy and limits on gains deferral broaden the base. Each dollar collected sends 50¢ to citizens equally, including children, 33¢ to the federal government, 12¢ to states and 5¢ to municipalities. An independent lottery selects 500 adults each year for staggered two-year terms in a 1,000-seat Citizens’ House, balancing geography, age and income. Members receive pay, job protection and care support. Congress sets taxes and mandatory benefits. After those obligations and reserves, the House directs the remaining federal budget through public votes. Local panels do the same for their own budgets. No panel can redirect the dividend.',
    'Suppose net annual receipts reach $16.5 trillion. With 317.86 million eligible citizens, the $8.25 trillion citizen share pays about $25,955 each before consumption tax. In Atlanta, Maya and her daughter receive about $51,910 together. When automation cuts Maya’s shifts, she can still pay rent. She also wins a seat on her city’s panel. A contractor proposes a new parking deck, but parents show that nearby childcare closes before the late shift ends. The panel funds evening care in existing schools instead. Maya can take the shifts she wants, and so can families who never drew a seat.',
    'The lottery cannot guarantee revenue. At $16.5 trillion the federal share is $5.445 trillion. Subtract the original $5.260 trillion adjusted budget and an assumed $100 billion for retiree top-ups, disability and survivor protections. That leaves $85 billion before new reserves or other costs. At $16 trillion the same assumptions produce an $80 billion deficit. A $100 basket can cost $150 after VAT, and noncitizens miss the dividend. Independent audits, rival expert briefs, published conflicts, human appeals and judicial review guard against capture. Professional managers run the public fund under rotating citizen oversight. Sustainable payouts split equally between citizens and services, outside these tax figures.',
    'Test the tax plan and the lottery separately. Publish recession budgets for every tier and delay conversion until recurring revenue covers protected benefits and essential services. In six matched pairs of counties, give every pilot household the same trial dividend and each county the same per-person project budget. Randomly assign one county in each pair to a paid citizens’ panel and the other to its elected council. After three years compare after-tax purchasing power, childcare access, rent arrears and spending by neighborhood. Expand only if the lowest-income households gain purchasing power, access gaps narrow and budgets balance.'
  ],
  refs: [
    ['America After AI · Half Tax 2.0 budget and safeguards','/half-tax-2.html','The original target is $16 trillion. The higher receipts here are a favorable assumption, not a revenue forecast.'],
    ['America After AI · The Citizens’ Lottery Republic','/#citizens-lottery','The hybrid extends the original chamber’s authority to discretionary public budgets.'],
    ...lotterySource.refs.map(([title,url]) => [title,url,'Background on representative selection and deliberation. The combined tax and budget system is an original proposal.'])
  ]
})
topics.push(...thriving)
