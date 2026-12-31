import type {MetadataRoute} from 'next'
import {topics} from './library'
import {site} from './seo'
// New models join the sitemap as soon as they join the library.
export default ():MetadataRoute.Sitemap=>['','/rankings','/forum','/half-tax-2.html',...topics.map(t=>'/models/'+t.slug),...topics.map(t=>'/forum/'+t.slug)].map(path=>({url:site+path}))
