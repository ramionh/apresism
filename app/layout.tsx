import './style.css'
import {page,site} from './seo'
// Keep the four public addresses under one canonical URL.
// Google rechecks this tag, so removing it would end Search Console access.
export const metadata={metadataBase:new URL(site),verification:{google:'1xn5YssJtrg7K7ahk99PTtEDaxLJwntqPkJhgtzLO7k'},...page('','America After AI — Life after capitalism','What comes after capitalism when AI does most of the work? Compare economic models by who gets paid, who decides and what could go wrong.')}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
