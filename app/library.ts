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
 if(topic.author.startsWith('Fiction')||topic.slug==='another-now')return 'Fictional economies'
 if(!topic.author||['job-guarantee','community-wealth','wellbeing-budget'].includes(topic.slug))return 'Policies and practice'
 return 'Books and research'
}

// Keep the private working paper separate from public background on VAT.
topics.push({
 slug:'half-tax', name:'The Half Tax', author:'',
 question:'Could a dividend replace retirement checks and share the gains from automation?',
 parts:[
  'The Half Tax Economic Evaluation (private working paper, §2) proposes ending US federal, state and local taxes on labor income, including payroll taxes on workers and employers. It would tax corporate profits after deducting wages, realized personal capital gains and domestic consumption at 50% each. The consumption tax uses invoice credits. A $100 purchase before VAT would cost $150. Citizens would split half of all receipts equally. The federal government would receive 25%, states 18% and municipalities 7%. The dividend would replace Social Security retirement benefits and federal civilian and military pensions.',
  'Hiring could become cheaper. If a business automates instead and earns higher taxable profits, citizens would share in those gains even without a paycheck.',
  'A retiree could lose more in benefits than the dividend pays, especially if sellers pass the tax on to shoppers. Owners could recast profits as wages or delay selling assets. The evaluation flags a federal funding gap even before adding protections for retirees (§§11–12, 19–20).',
  'Compare household purchasing power by age and income under current policy, the proposal and a version that honors accrued pensions. Vary how much VAT reaches prices and how long investors delay sales. Report the share of households losing income and the budget gap at each level of government.'
 ],
 refs:[
  ['Tax Policy Center · How would a VAT be collected?', 'https://taxpolicycenter.org/briefing-book/how-would-vat-be-collected', 'Explains how businesses offset tax paid on inputs against tax collected on sales.'],
  ['Tax Policy Center · Who would bear the burden of a VAT?', 'https://taxpolicycenter.org/briefing-book/who-would-bear-burden-vat', 'Examines how the burden varies across households. Neither article evaluates the Half Tax package.']
 ]
})
