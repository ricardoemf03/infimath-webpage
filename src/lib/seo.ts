import { academy } from '../config/academy'
export function pageHead(title: string, description: string, path = '/') {
  return {
    meta: [
      { title: title + ' | InfiMath' },
      { name: 'description', content: description },
      { property: 'og:title', content: title + ' | InfiMath' },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'es_GT' },
      { property: 'og:site_name', content: academy.name },
      { property: 'og:url', content: academy.origin + path },
      { property: 'og:image', content: academy.origin + '/brand/social.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: academy.origin + path }],
  }
}
