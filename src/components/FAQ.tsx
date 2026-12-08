import { faqs } from '../config/academy'
export function FAQ({ limit }: { limit?: number }) {
  return <div className="faq-list">{faqs.slice(0, limit).map((faq) => <details key={faq.question}><summary>{faq.question}<span aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}</div>
}
