import { useState } from 'react'
import type { ReactNode } from 'react'

export type FaqItem = {
  question: string
  answer: ReactNode
}

export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div className="faq-item" key={item.question}>
            <button
              className="faq-question"
              type="button"
              aria-expanded={expanded}
              aria-controls={`faq-answer-${index}`}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true" />
            </button>
            <div className={`faq-panel${expanded ? ' is-open' : ''}`} id={`faq-answer-${index}`} role="region">
              <div className="faq-panel-inner">
                <p className="faq-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
