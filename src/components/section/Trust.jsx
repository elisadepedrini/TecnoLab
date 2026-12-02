import { Award } from 'lucide-react'
import TestimonialCard from '../ui/TestimonialCard'

// Partner inventati: l'azienda è fittizia
const partners = ['Arcvolt Institute', 'Nexobus Partner Pro', 'Gridwell Ecoexpert', 'Ferrantia Certified'];

const testimonials = [
    {
        quote: 'Ristrutturazione integrale di una villa di 450 mq sul Lago di Como. L\'integrazione tra le linee a scomparsa nel controsoffitto e la domotica vocale è pura perfezione esecutiva.',
        name: 'Arch. Matteo Rinaldi',
        role: 'Studio Rinaldi Architettura, Milano',
        initialColor: 'var(--volt)',
    },
    {
        quote: 'Revamping completo cabina MT da 1600 kVA durante la fermata estiva. Lavoro concluso con 36 ore di anticipo rispetto al cronoprogramma. Professionalità indiscutibile.',
        name: 'Ing. Gianluigi Baresi',
        role: 'Plant Manager, Precision Steel S.p.A.',
        initialColor: 'var(--peach)',
    },
    {
        quote: 'Impianto fotovoltaico da 18 kW con batterie a stato solido. Bolletta elettrica azzerata nei primi 8 mesi e app TecnoLab fluidissima per verificare ogni micro-watt.',
        name: 'Elena De Micheli',
        role: 'Proprietaria Residenza, Torino',
        initialColor: 'var(--text)',
    },
];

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
            <div className="row g-4">
                {testimonials.map(testimonial => (
                    <div className="col-12 col-lg-4" key={testimonial.name}>
                        <TestimonialCard {...testimonial} />
                    </div>
                ))}
            </div>
        </section>
    )
}
