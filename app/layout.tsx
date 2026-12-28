import './style.css'
// Keep the four public addresses under one canonical URL.
export const metadata={title:'Apresism — Life after capitalism',description:'An independent nonprofit think tank studying wealth, ownership and public life in an economy transformed by AI.',alternates:{canonical:'https://apresism.org'},openGraph:{images:['https://apresism.org/commons.webp']}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
