import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/what-we-do", "/knowledge-hub", "/membership", "/contact", "/donate"].map((path) => ({ url: `https://inyibiba.qwabi.co.za${path}` }))
}
