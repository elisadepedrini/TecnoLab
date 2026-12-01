import lightsHome from '../../assets/lights-home.jpg'
import { Sun } from 'lucide-react'
import Badge from '../ui/Badge'
import InfoTile from '../ui/InfoTile'
import ProgressBar from '../ui/ProgressBar'

export default function HeroCard() {

    return (
        <div
            className="position-relative overflow-hidden h-100"
            style={{ borderRadius: 'var(--radius-card)', minHeight: '34rem' }}
        >
            <img
                src={lightsHome}
                alt="Soggiorno domotico con pannello KNX e vista sulla città di notte"
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{ objectFit: 'cover' }}
            />

            {/* Pannello in alto */}
            <div className="position-absolute top-0 start-0 end-0 p-3">
                <InfoTile
                    icon={<Sun size={18} />}
                    label="Assorbimento rete"
                    value={<>4.2 kW <span className="c-volt" style={{ fontWeight: 400 }}>(98% da Solare)</span></>}
                    aside={<Badge dot>KNX Attivo</Badge>}
                />
            </div>

            {/* Storage in basso */}
            <div
                className="position-absolute bottom-0 start-0 end-0 px-4 pb-4 pt-5"
                style={{ background: 'linear-gradient(to bottom, transparent, var(--bg-deep) 45%)' }}
            >
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="label label-sm c-text">Storage BESS a stato solido</span>
                    <span className="label label-sm c-volt">96% Carico</span>
                </div>

                <ProgressBar value={96} label="Carica storage BESS" />

                <div className="d-flex justify-content-between mt-2 body-sm">
                    <span className="c-text-p">Autonomia stimata: 18h 40min</span>
                    <span className="c-peach" style={{ fontWeight: 600 }}>Modalità Isola Pronta</span>
                </div>
            </div>
        </div>
    )
}
