import './style.css'
import {page,site} from './seo'
// Keep the four public addresses under one canonical URL.
// Google and Bing recheck these tags, so removing one would end access to that search tool.
export const metadata={metadataBase:new URL(site),verification:{google:'1xn5YssJtrg7K7ahk99PTtEDaxLJwntqPkJhgtzLO7k',other:{'msvalidate.01':'4C43B494C1485CBBD3819DD8A1250633'}},...page('','America After AI: Life after capitalism','What comes after capitalism when AI does most of the work? Compare economic models by who gets paid, who decides and what could go wrong.')}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{children}{/* Record page views through Vercel Web Analytics. */}
      <script defer src="/_vercel/insights/script.js" />
      </body></html>}
