import { ShieldCheck, Cpu, ShieldLock } from 'lucide-react'
import FeatureCard from '../ui/FeatureCard'

const pillars = [
    {
        icon: ShieldCheck,
        iconColor: 'var(--volt)',
        title: 'Sicurezza e Conformità Certificata',
        description: 'Ogni conduttore viene collaudato con verificatori multifunzione calibrati. Rilascio istantaneo del fascicolo tecnico con asseverazione DM 37/08 e schemi unifilari digitalizzati su cloud.',
    },
    {
        icon: Cpu,
        iconColor: 'var(--plasma)',
        title: 'Hardware 2026 AI-Ready',
        description: 'I nostri quadri sono predisposti per algoritmi dinamici di acquisto energia su mercati spot e gestione programmata dei carichi pesanti in base a previsioni meteo e consumi abitudinari.',
    },
    {
        icon: ShieldLock,
        iconColor: 'var(--rose)',
        title: 'Garanzia Elettrica Totale 10 Anni',
        description: 'Sostituzione immediata a costo zero di qualsiasi componente modulare o dispositivo di protezione che presenti anomalie. Monitoraggio telemetrico attivo 24 ore su 24 per prevenire guasti.',
    },
];

export default function Pillars() {

    return (
        <section id="chi-siamo" className="bg-base px-3 px-lg-5 py-5">
            <div className="mb-5" style={{ maxWidth: '40rem' }}>
                <p className="label label-sm c-peach mb-2">Standard esecutivo superiore</p>
                <h2 className="headline-lg c-text mb-0">I Tre Pilastri dell'Ingegneria Elettrica TecnoLab</h2>
            </div>

            <div className="row g-4">
                {pillars.map(({ icon: Icon, ...pillar }) => (
                    <div className="col-12 col-lg-4" key={pillar.title}>
                        <FeatureCard icon={<Icon size={20} />} {...pillar} />
                    </div>
                ))}
            </div>
        </section>
    )
}
