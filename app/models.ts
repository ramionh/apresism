// Each review follows a common framework so readers can compare proposals.
export const models=[
 ['Universal basic income','Who gets a check?',
 'Every resident receives an unconditional payment. A tax on profits, rents or consumption funds the pool. Paying 100,000 residents $1,000 a month takes $1.2 billion a year before tax recovery or administrative costs.',
 'Cash gives people room to refuse unsafe work, change careers or care for family. It can run through existing payment systems where residents already have accounts.',
 'Landlords may absorb the gains where housing supply is fixed. A flat payment can leave disabled people worse off if it replaces higher targeted benefits.',
 'Pilot a supplement without cutting existing support. Compare rent-adjusted income, unpaid care and food insecurity against a matched area. Reject expansion if the lowest income group loses ground after taxes.'],
 ['Universal basic services','What should be free at the point of use?',
 'Public budgets pay providers directly for a defined floor of housing, transit, healthcare or connectivity. Residents have an entitlement to service even when earnings fall to zero.',
 'Shared purchasing can spread fixed costs. A bus route can keep serving a neighborhood even when individual fares cannot cover it.',
 'A legal entitlement without capacity becomes a queue. Central buyers may miss rural needs or set standards that exclude some users.',
 'Start with one service. Fund extra capacity before removing fares. Track travel time, denied boardings and access for wheelchair users against similar routes. Revise the plan if waits grow.'],
 ['Social wealth funds','Who owns the machines?',
 'A public trust acquires diversified stakes through equity contributions or public investment. It distributes a share of long-run returns equally and retains a buffer for downturns.',
 'Residents can share in automation gains even if their employment disappears. Voting rights can influence how firms deploy technology.',
 'A fund needs initial capital. Political capture and falling asset prices can undermine payouts just when households need them.',
 'Publish holdings and votes. Simulate a 40% market drawdown with no new contributions. If the dividend floor requires selling depleted assets, reduce the promised payout or add a separate guarantee.'],
 ['Worker cooperatives','Who decides when a job is automated?',
 'Worker-members vote on investment and divide the surplus under agreed rules. A cooperative could choose a shorter week at constant pay after introducing automation.',
 'People facing displacement have a say in the terms. Local knowledge can guide which tasks to automate first.',
 'Members bear business risk alongside job risk. As employment shrinks, a small group of insiders may keep the benefits.',
 'Compare conversions with similar conventional firms over three years. Count former workers and contractors in the results. Test community ownership if gains depend on excluding displaced members.'],
 ['The knowledge commons','Who can copy and improve an idea?',
 'A consortium funds the first copy of a tool, curriculum or design. Open licenses allow reuse. Members govern maintenance, safety review and access to scarce computing capacity.',
 'One investment can serve many communities. Local teams can adapt the work without negotiating a separate license.',
 'Copying code is cheap. Updating it, running models and handling security reports require ongoing labor. Large users may take more than they contribute.',
 'Release a publicly funded translation tool. Track independent deployments, cost per successful translation by language and time to fix defects. Require a maintenance budget before expanding.'],
 ['Participatory planning','Who sets priorities under scarcity?',
 'Residents propose uses for a fixed budget. Technical teams publish resource requirements. Assemblies deliberate, vote and revise allocations as constraints change.',
 'People can express needs that markets miss when purchasing power is unequal. Public reasons make tradeoffs visible.',
 'Meetings favor those with time. A majority can overlook minorities. Incorrect forecasts can produce shortages even with broad consent.',
 'Allocate part of a municipal energy budget. Reserve essential supply, compensate participants and offer offline ballots. Measure unmet need and representation. Reopen decisions when essential demand goes unserved.']
]
// Key citations by model name to keep them paired when the list is reordered.
export const references:Record<string,string[][]>={
  "Universal basic income": [
    [
      "World Bank · Exploring Universal Basic Income",
      "https://documents1.worldbank.org/curated/en/993911574784667955/pdf/Exploring-Universal-Basic-Income-A-Guide-to-NavigatingConcepts-Evidence-and-Practices.pdf#page=172",
      "Compares payment levels, financing and who gains or loses when a universal payment replaces existing benefits."
    ],
    [
      "NBER · Guaranteed income in two US states",
      "https://www.nber.org/papers/w32719",
      "The experiment found a reduction in paid work among recipients. It tested a temporary transfer to selected households, so it cannot establish the economy-wide effects of permanent basic income."
    ]
  ],
  "Universal basic services": [
    [
      "UCL Institute for Global Prosperity · Universal Basic Services",
      "https://www.ucl.ac.uk/bartlett/research-projects/2022/jan/universal-basic-services",
      "Sets out the case for providing essentials through public services. This is a policy proposal."
    ],
    [
      "Transportation Research Board · Transit Capacity and Quality of Service Manual",
      "https://onlinepubs.trb.org/onlinepubs/tcrp/tcrp_rpt_165ch-03.pdf#page=41",
      "Provides a framework for measuring service quality and capacity, two constraints on the transit pilot above."
    ]
  ],
  "Social wealth funds": [
    [
      "Alaska Permanent Fund Corporation · Understanding the fund",
      "https://apfc.org/fund-news/fact-or-myth-understanding-the-alaska-permanent-fund/",
      "Explains how a draw based on several years of market values supports dividends and public services. The automation fund above adapts this idea."
    ],
    [
      "Jones & Marinescu · The Alaska Permanent Fund",
      "https://www.nber.org/papers/w24312",
      "The authors found no overall decline in employment and an increase in part-time work following Alaska’s dividend."
    ]
  ],
  "Worker cooperatives": [
    [
      "International Labour Organization · Worker cooperatives",
      "https://www.ilo.org/worker-cooperatives",
      "Describes how workers participate in ownership and governance."
    ],
    [
      "Pencavel, Pistaferri & Schivardi · Wages, Employment, and Capital",
      "https://www.iza.org/publications/dp/2188/wages-employment-and-capital-in-capitalist-and-worker-owned-firms",
      "In Italian data, employment was more stable in worker-owned firms, while wages were lower on average and fluctuated more. This comparison does not isolate the effects of automation."
    ]
  ],
  "The knowledge commons": [
    [
      "UNESCO · Open Educational Resources",
      "https://www.unesco.org/en/open-educational-resources",
      "Explains the licensing rights that let educators adapt and redistribute materials."
    ],
    [
      "Linux Foundation · Open Source Maintainers",
      "https://www.linuxfoundation.org/hubfs/LF%20Research/Open%20Source%20Maintainers%202023%20-%20Report.pdf#page=27",
      "Maintainers describe the demands of ongoing work and burnout. A license alone cannot guarantee support."
    ]
  ],
  "Participatory planning": [
    [
      "Participatory Budgeting Project · How the process works",
      "https://www.participatorybudgeting.org/about-pb/",
      "Describes how residents develop proposals and vote on spending."
    ],
    [
      "World Bank · Participatory budgeting",
      "https://documents.worldbank.org/curated/en/113141468193759381/pdf/434090WP0Box3211Dec1061Eng01PUBLIC1.pdf#page=9",
      "Discusses participation across the budget cycle. The energy allocation example above is an America After AI proposal."
    ]
  ]
}
