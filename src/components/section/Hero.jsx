import Button from '../ui/Button';
import HeroCard from './HeroCard';
import Stat from '../ui/Stat';
import { Zap, Play } from 'lucide-react'

const stats = [
    { value: '0.08 s', label: 'Switch UPS ibrido', color: 'var(--volt)' },
    { value: '100%', label: 'DM 37/08 Lett. A-G' },
    { value: '30 Anni', label: 'Garanzia impianti FV', color: 'var(--peach)' },
];

export default function Hero() {

    const dot = {
        width: 4, height: 4, borderRadius: '50%',
        backgroundColor: 'var(--text-muted)', opacity: 0.5,
    };

    return (
        <section id="home" className="hero row mx-0 px-2 ps-lg-5 pe-lg-0 pt-4">
            <div className="col-12 col-lg-7">
                <div className="hero-pill d-inline-flex align-items-center flex-wrap column-gap-3 row-gap-1 px-4 py-2 body-xs label bg-badge2">
                    <span className="d-inline-flex align-items-center gap-2" style={{ color: 'var(--volt)', letterSpacing: '1px' }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--volt)' }} />
                        12 SQUADRE ATTIVE SUL TERRITORIO
                    </span>

                    <span className="d-none d-md-inline-block" style={dot} />
                    <span style={{ color: 'var(--text-p)', letterSpacing: '1px' }}>Tempo Medio Risposta 28 min</span>

                    <span className="d-none d-md-inline-block" style={dot} />
                    <span style={{ color: 'var(--rose)', letterSpacing: '1px' }}>H24 PRONTO INTERVENTO</span>
                </div>

                <p className='my-4 body-sm c-peach' style={{fontWeight: '500', letterSpacing: '1px'}}>INGEGNERIA ELETTRICA & SISTEMI ENERGETICI 2026</p>

                <h1 className="headline-display c-text">L'Energia che <span className="d-block headline-display title-circuit">Plasma</span> il Futuro.</h1>

                <p className="c-text-p body-md">Progettazione elettrotecnica avanzata, domotica neurale KNX, fotovoltaico con accumulo a stato solido e quadri MT/BT industriali certificati. Sicurezza assoluta, zero cadute di tensione e controllo biometrico in un solo tocco.</p>


                <div className='d-flex flex-column flex-sm-row gap-3 gap-sm-4'>
                    <Button href="#contatti"><Zap size={18} style={{color: 'black', marginRight: '1rem'}} /> RICHIEDI SOPRALLUOGO GRATUITO</Button>
                    <Button variant='dark' href="#servizi"><Play size={18} style={{border: 'b-volt', marginRight: '1rem'}}/>ESPLORA SOLUZIONI</Button>
                </div>

                <div className='row g-3 mt-4 mt-lg-5'>
                    {stats.map(stat => (
                        <div className='col-4' key={stat.label}>
                            <Stat {...stat} />
                        </div>
                    ))}
                </div>
            </div>


            {/* Immagine */}
            <div className="col-12 col-lg-5 pe-lg-5 pt-5 pt-lg-0 pb-4">
                <HeroCard />
            </div>

        </section>
    )
}
