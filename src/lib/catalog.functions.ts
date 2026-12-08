import { createServerFn } from '@tanstack/react-start'
import { academy } from '../config/academy'
import type { Catalog } from './catalog'
export const readCatalog = createServerFn({ method: 'GET' }).handler(async (): Promise<Catalog> => {
  if (!academy.catalogEnabled) return { state: 'coming-soon', courses: [] }
  try {
    const { WhopClient } = await import('@whop/sdk')
    const client = new WhopClient({ token: process.env.WHOP_API_KEY ?? '', baseUrl: (process.env.WHOP_API_ORIGIN ?? 'https://api.whop.com') + '/api/v1' })
    const page = await client.products.list({ account_id: academy.accountId, visibilities: ['visible'], first: 100 })
    const courses: Catalog['courses'] = []
    for await (const product of page) {
      if (!academy.previewProductIds.includes(product.id)) continue
      if (!product.experiences.some((experience) => experience.app?.id === 'app_0vPZThfBpAwLo')) continue
      const plan = product.default_variant
      const money = plan?.billing_type === 'renewal' ? plan.renewal_price : plan?.initial_price
      const rawCurriculum = product.metadata?.curriculum
      const accountRoute = typeof product.account?.route === 'string' ? product.account.route : null
      if (!accountRoute) continue
      courses.push({
        id: product.id, title: product.title, headline: product.headline, description: product.description,
        image: product.gallery_images[0]?.url ?? product.logo_url,
        price: money ? new Intl.NumberFormat('es-GT', { style: 'currency', currency: money.currency.toUpperCase(), minimumFractionDigits: money.display_decimals, maximumFractionDigits: money.display_decimals }).format(Number(money.amount)) : null,
        billing: plan ? plan.billing_type === 'one_time' ? 'Pago único' : 'Renovación cada ' + plan.billing_period + ' días' : null,
        curriculum: Array.isArray(rawCurriculum) ? rawCurriculum.filter((item): item is string => typeof item === 'string') : [],
        whopUrl: 'https://whop.com/' + encodeURIComponent(accountRoute) + '/' + encodeURIComponent(product.route) + '/',
      })
    }
    return { state: 'ready', courses }
  } catch {
    console.error('[catalog] No se pudo consultar el catálogo de Whop.')
    return { state: 'unavailable', courses: [] }
  }
})
