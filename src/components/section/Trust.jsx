import { Award } from 'lucide-react'
import TestimonialCard from '../ui/TestimonialCard'
import { partners, testimonials } from '../../data/trust'

export default function Trust() {

    return (
        <section className="bg-base px-3 px-lg-5 py-5" aria-label="Partner e recensioni">

            {/* Partner */}
            <div className="bg-carbon2 px-4 py-4 mb-4" style={{ borderRadius: 'var(--radius-card)' }}>
                <p className="d-flex align-items-center gap-2 body-sm c-volt mb-3" style={{ textTransform: 'uppercase' }}>
                    <Award size={16} aria-hidden="true" />
                    Partner ufficiali & certificati:
                </p>
                <ul className="list-unstyled d-flex flex-wrap column-gap-5 row-gap-2 mb-0">
                    {partners.map(partner => (
                        <li key={partner} className="headline-sm c-text-p" style={{ textTransform: 'uppercase' }}>
                            {partner}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Recensioni */}
            <div className="row g-4 mobile-scroller" role="region" aria-label="Recensioni, scorri per vederle tutte" tabIndex={0}>
                {testimonials.map(testimonial => (
                    <div className="col-12 col-lg-4" key={testimonial.name}>
                        <TestimonialCard {...testimonial} />
                    </div>
                ))}
            </div>
        </section>
    )
}
