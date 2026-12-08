import { Send, MessageCircle, ExternalLink } from 'lucide-react'
import type { ReactNode } from 'react'
import { socials } from '../config/academy'
function BrandIcon({ name }: { name: string }) {
  let shape: ReactNode
  if (name === 'youtube') shape = <><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>
  else if (name === 'instagram') shape = <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>
  else if (name === 'facebook') shape = <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V1.5c-.7-.2-1.7-.3-3-.3-3 0-5 1.8-5 5V9H7v4h3v8" />
  else shape = <path d="M4 3h4l12 18h-4zM20 3 4 21" />
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shape}</svg>
}
export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? 'social-compact' : 'social-grid'}>{socials.map((social) => {
    const Icon = social.icon === 'send' ? Send : social.icon === 'message' ? MessageCircle : null
    return <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="social-link" aria-label={compact ? social.name + ' (abre en otra pestaña)' : undefined}>
      {Icon ? <Icon size={21} strokeWidth={1.5} aria-hidden="true" /> : <BrandIcon name={social.icon} />}
      {!compact && <><span><strong>{social.name}</strong><span>{social.handle}</span></span><ExternalLink className="social-external" size={16} aria-hidden="true" /></>}
    </a>
  })}</div>
}
