export type Course = { id: string; title: string; headline: string | null; description: string | null; image: string | null; price: string | null; billing: string | null; curriculum: string[]; whopUrl: string }
export type Catalog = { state: 'coming-soon' | 'ready' | 'unavailable'; courses: Course[] }
