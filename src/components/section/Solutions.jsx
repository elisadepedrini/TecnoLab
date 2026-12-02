import { CircleCheck } from 'lucide-react'
import smartAutomation from '../../assets/solutions/smartAutomation.png'
import zeroEmissioni from '../../assets/solutions/zeroEmissioni.png'
import impiantiIndustriali from '../../assets/solutions/impiantiIndustriali.png'
import Badge from '../ui/Badge'
import Tag from '../ui/Tag'
import SolutionCard from '../ui/SolutionCard'
import EmergencyCard from './EmergencyCard'

const smartFeatures = [
    { label: 'Luce Dinamica', value: 'CCT Tunable White', color: 'var(--volt)' },
    { label: 'Gestione Carichi', value: 'Anti-sgancio intelligente', color: 'var(--peach)' },
    { label: 'Biometria & AI', value: 'Scenari predittivi', color: 'var(--text)' },
];

const solarChecks = [
    'Rendimento garantito 30 anni (>87.4%)',
    'Ricarica veicoli elettrici bidirezionale V2H',
    'Gestione GSE e pratiche Enel a carico nostro',
];

const industrialTags = [
    'Cabine trasformazione 15-20 kV',
    'Termografia all\'infrarosso',
    'Manutenzione predittiva',
];

export default function Solutions() {

    return (
        <section id="servizi" className="bg-base px-3 px-lg-5 py-5">

            {/* Intestazione */}
            <div className="row align-items-end mb-5">
                <div className="col-12 col-lg-7">
                    <p className="label label-sm c-volt mb-2">Architettura dei sistemi</p>
                    <h2 className="headline-lg c-text mb-0">
                        Soluzioni Elettrotecniche ad Alta Tensione d'Ingegneria
                    </h2>
                </div>
                <div className="col-12 col-lg-4 offset-lg-1 mt-3 mt-lg-0">
                    <p className="body-sm c-text-p mb-0">
                        Dalla residenza contemporanea ultra-connessa ai complessi produttivi automatizzati:
                        un'unica regia tecnica per ogni kilowattora.
                    </p>
                </div>
            </div>

            {/* Griglia */}
            <div className="row g-4">
                <div className="col-12 col-lg-7">
                    <SolutionCard
                        id="smart"
                        image={smartAutomation}
                        imageAlt="Loft domotico con luci LED e pannello di controllo a parete"
                        badge={<Badge>SMART AUTOMATION 2026</Badge>}
                        title="Impianti Smart & Domotica AI"
                        description="Standard KNX e protocolli DALI-2 sincronizzati da machine-learning locale per auto-ottimizzare comfort climatico, illuminotecnica circadiana e bilanciamento dei carichi senza dispersioni."
                    >
                        <div className="row g-2">
                            {smartFeatures.map(feature => (
                                <div className="col-12 col-sm-4" key={feature.label}>
                                    <div className="bg-badge2 h-100 px-3 py-2" style={{ borderRadius: 'var(--radius)' }}>
                                        <p className="label label-sm mb-1" style={{ color: feature.color }}>{feature.label}</p>
                                        <p className="body-xs c-text-p mb-0">{feature.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SolutionCard>
                </div>

                <div className="col-12 col-lg-5">
                    <SolutionCard
                        id="fotovoltaico"
                        image={zeroEmissioni}
                        imageAlt="Casa in pietra con pannelli fotovoltaici e sistema di accumulo al tramonto"
                        badge={<Badge color="var(--text-p)">ZERO EMISSIONI</Badge>}
                        title="Fotovoltaico & BESS Dinamico"
                        description="Moduli bifacciali TOPCon al silicio cristallino con microinverter dedicati e sistemi d'accumulo con celle a stato solido non infiammabili."
                    >
                        <ul className="list-unstyled mb-0">
                            {solarChecks.map(check => (
                                <li className="d-flex align-items-center gap-2 body-sm c-text-p mb-1" key={check}>
                                    <CircleCheck size={14} className="c-volt flex-shrink-0" />
                                    {check}
                                </li>
                            ))}
                        </ul>
                    </SolutionCard>
                </div>

                <div className="col-12 col-lg-6">
                    <SolutionCard
                        id="industriale"
                        image={impiantiIndustriali}
                        imageAlt="Quadro elettrico industriale aperto con bracci robotici sullo sfondo"
                        badge={<Badge color="var(--text)">QUADRI BT / MT & PLC</Badge>}
                        title="Impianti Industriali e Cabine MT"
                        titleSize="sm"
                        description="Realizzazione quadri Form 4b conformi CEI EN 61439-1/2, rifasamento automatico, canalizzazioni blindosbarra e telecontrollo SCADA per poli produttivi ad alta intensità."
                    >
                        <div className="d-flex flex-wrap gap-2">
                            {industrialTags.map(tag => <Tag key={tag}>{tag.toUpperCase()}</Tag>)}
                        </div>
                    </SolutionCard>
                </div>

                <div className="col-12 col-lg-6">
                    <EmergencyCard />
                </div>
            </div>
        </section>
    )
}
