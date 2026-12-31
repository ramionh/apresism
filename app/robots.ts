import type {MetadataRoute} from 'next'
// Everything published here is meant to be read, by search engines and AI assistants alike.
export default ():MetadataRoute.Robots=>({rules:{userAgent:'*',allow:'/'},sitemap:'https://americaafterai.com/sitemap.xml'})
