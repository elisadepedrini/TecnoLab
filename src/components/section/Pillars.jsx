import FeatureCard from '../ui/FeatureCard'
import { pillars } from '../../data/pillars'

export default function Pillars() {

    return (
        <section id="chi-siamo" className="bg-base px-3 px-lg-5 py-5">
            <div className="mb-5" style={{ maxWidth: '40rem' }}>
                <p className="label label-sm c-peach mb-2">Standard esecutivo superiore</p>
                <h2 className="headline-lg c-text mb-0">I Tre Pilastri dell'Ingegneria Elettrica TecnoLab</h2>
            </div>

            <div className="row g-4 mobile-scroller" role="region" aria-label="I tre pilastri, scorri per vederli tutti" tabIndex={0}>
                {pillars.map(({ icon: Icon, ...pillar }) => (
                    <div className="col-12 col-lg-4" key={pillar.title}>
                        <FeatureCard icon={<Icon size={20} />} {...pillar} />
                    </div>
                ))}
            </div>
        </section>
    )
}
