import {youtube} from '../library'
import {examples,metrics} from '../rankings/score'
import {about,site,standings} from '../seo'
export const dynamic='force-static'
// A plain-text guide built from the same facts and scores as the public pages.
export const GET=()=>new Response(`# America After AI

> ${about}

America After AI compares economic models by how well each would work if AI removed paid work faster than new jobs appeared. Scores run from 0 to 100 and average ${metrics.length} equally weighted tests. They are illustrative AI judgments about a hypothetical future, not votes, forecasts or measurements. Some models are fictional.

## Main pages
- [Rankings](${site}/rankings): every model, its score and how scoring works
- [Home](${site}/): the founding thesis, model library and research notes
- [Half Tax 2.0](${site}/half-tax-2.html): the full policy brief
- [Open forum](${site}/forum): public discussion of each model
- [YouTube](${youtube}): animated stories about life under different models

## Model reviews, highest score first
${standings.map(({topic,score})=>`- [${topic.name}](${site}/models/${topic.slug}): ${score.toFixed(1)}. ${examples[topic.slug][1]}`).join('\n')}
`,{headers:{'content-type':'text/plain; charset=utf-8'}})
