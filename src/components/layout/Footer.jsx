import { Zap } from 'lucide-react'
import Tag from '../ui/Tag'

export default function Footer() {

    return (
        <>
            <div className="container-fluid row pt-5">

                {/* Prima colonna */}
                <div className="container col-4 d-flex flex-column">
                    <h3 className="headline-sm c-text">TECNOLAB</h3>
                    <p className="body-sm c-text-p">Ingegneria elettrotecnica d'avanguardia, domotica KNX integrata, impianti industriali certificati e transizione fotovoltaica avanzata. Precisione ed eccellenza energetica 2026.</p>
                    <div className="container-fluid d-flex flex-wrap gap-2 w-30 c-text-p">
                        <Tag>37/08 LETT. A, B, C</Tag>
                        <Tag>ISO 9001:2015</Tag>
                        <Tag color = 'var(--volt)'>ALTA TENSIONE CEI 11-27</Tag>
                    </div>
                </div>


                {/* Seconda colonna */}
                <div className="container col-2 d-flex flex-column">
                    <h4 className="headline-xs c-text pb-2">NAVIGAZIONE</h4>
                    <ul className="list-unstyled c-text-p body-sm lh-lg">
                        <li><a className="footer-link" href="#industriale">Servizi industriali</a></li>
                        <li><a className="footer-link" href="#smart">Smart Automation</a></li>
                        <li><a className="footer-link" href="#fotovoltaico">Fotovoltaico & BESS</a></li>
                        <li><a className="footer-link" href="#chi-siamo">Profilo Aziendale</a></li>
                        <li><a className="footer-link" href="#contatti">Contatti & Sedi</a></li>
                    </ul>
                </div>


                {/* Terza colonna */}
                <div className="container col-3 d-flex flex-column">
                    <h4 className="headline-xs c-text pb-2">EMERGENZE & HUB</h4>
                    <div className="card bg-carbon2">
                        <div className="card-body">
                            <h4 className="card-title body-sm w-4 c-peach">CENTRALE OPERATIVA H24</h4>
                            <h3 className="headline-sm c-text">800 920 400</h3>
                            <p className="body-sm c-text-p">Intervento prioritario entro 45 min su tutta la rete industriale.</p>
                        </div>
                    </div>
                </div>



                {/* Quarta colonna */}
                <div className="col-3 d-flex flex-column">
                    <h4 className="headline-xs c-text pb-2">BOLLETTINO TECNICO</h4>
                    <p className="body-sm c-text-p">
                        Aggiornamenti normativi, bandi transizione 5.0 e innovazioni di rete.
                    </p>

                    <form className="bg-carbon2 d-flex align-items-center">
                        <input
                            type="email"
                            className="flex-grow-1 bg-transparent body-sm border-0 ps-2 c-text"
                            placeholder="Indirizzo email aziendale"
                            aria-label="Indirizzo email aziendale"
                        />
                        <button type="submit" className="btn cursor-pointer" aria-label="Iscriviti">
                            <Zap size={18} className="c-volt" />
                        </button>
                    </form>
                    <p className="c-text-p" style={{fontSize: '12px', fontFamily: 'Space Grotesk'}}>Frequenza mensile. Nessun invio promozionale non richiesto.</p>
                </div>


            </div>
        </>
    )
}