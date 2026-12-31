// Make production independent of third-party image hosting and include the artwork in source exports.
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {zipSync} from 'fflate'
import sharp from 'sharp'
mkdirSync('public',{recursive:true})
if(!existsSync('public/commons.webp')){
 const response=await fetch('https://d8j0ntlcm91z4.cloudfront.net/user_3Do2AnhUbBWzQrkAwSpw0W6lmjG/hf_20261228_032743_37cd75f7-4fcf-4958-a690-763fbe29eda5.4337dac0ff6d11c7d6fff1c3cf1484844e67e61c6c70ddfb035bc836178c8413.png',{signal:AbortSignal.timeout(30000)})
 if(!response.ok) throw Error('Illustration unavailable')
 await sharp(Buffer.from(await response.arrayBuffer())).resize(2200).webp({quality:86}).toFile('public/commons.webp')
}
// Phones crop the artwork, so they get a smaller file.
await sharp('public/commons.webp').resize(1200).webp({quality:82}).toFile('public/commons-1200.webp')
// Social previews need a widely supported format at a standard size.
await sharp('public/commons.webp').resize(1200,630,{fit:'cover',position:'right'}).jpeg({quality:84}).toFile('public/share.jpg')
// Explicitly list publication files. Never bundle credentials, caches or local environment files.
const files=['next.config.ts','public/half-tax-2.html','package.json','prepare.mts','tsconfig.json','public/commons.webp','public/commons-1200.webp','app/global.d.ts','app/layout.tsx','app/page.tsx','app/lab.tsx','app/models.ts','app/style.css','app/icon.svg','app/submit.ts','app/proposal.tsx','app/library.ts','app/forum/layout.tsx','app/forum/page.tsx','app/forum/[slug]/page.tsx','app/forum/actions.ts','app/forum/discussion.tsx','app/reveal.tsx','app/rankings/page.tsx','app/rankings/score.ts','app/rankings/actions.ts','app/rankings/ranking.tsx','app/rankings/leaderboard.tsx','app/rankings/leaderboard.css','app/rankings/answers.tsx','app/models/models.css','app/models/[slug]/page.tsx','app/seo.tsx','app/robots.ts','app/sitemap.ts','app/llms.txt/route.ts']
writeFileSync('public/america-after-ai-source.zip',zipSync(Object.fromEntries(files.map(path=>[path,readFileSync(path)]))))
