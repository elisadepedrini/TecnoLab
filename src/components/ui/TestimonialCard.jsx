import { Star } from 'lucide-react'
import IconBox from './IconBox'

export default function TestimonialCard({ quote, name, role, initialColor = 'var(--volt)', rating = 5 }) {

    return (
        <figure className="bg-carbon2 h-100 d-flex flex-column p-4 mb-0" style={{ borderRadius: 'var(--radius-card)' }}>
            <div className="d-flex gap-1 c-volt mb-3" role="img" aria-label={`Valutazione ${rating} su 5`}>
                {Array.from({ length: rating }, (_, i) => (
                    <Star key={i} size={12} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                ))}
            </div>

            <blockquote className="body-sm c-text-p mb-4" style={{ lineHeight: 1.6 }}>
                “{quote}”
            </blockquote>

            <figcaption className="d-flex align-items-center gap-3 mt-auto">
                <IconBox color={initialColor} size={36} className="headline-sm">
                    <span style={{ fontSize: '1rem' }}>{name.replace(/^(Arch\.|Ing\.|Dott\.)\s*/, '').charAt(0)}</span>
                </IconBox>
                <span className="d-flex flex-column">
                    <span className="body-xs c-text" style={{ fontWeight: 700 }}>{name}</span>
                    <span className="body-xs c-volt mt-1">{role}</span>
                </span>
            </figcaption>
        </figure>
    )
}
