import { Star } from 'lucide-react'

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
                <span
                    className="d-inline-flex align-items-center justify-content-center bg-badge2 flex-shrink-0 headline-sm"
                    style={{ width: 36, height: 36, borderRadius: 'var(--radius)', color: initialColor, fontSize: '1rem' }}
                    aria-hidden="true"
                >
                    {name.replace(/^(Arch\.|Ing\.|Dott\.)\s*/, '').charAt(0)}
                </span>
                <span className="d-flex flex-column">
                    <span className="body-xs c-text" style={{ fontWeight: 700 }}>{name}</span>
                    <span className="body-xs c-volt mt-1">{role}</span>
                </span>
            </figcaption>
        </figure>
    )
}
