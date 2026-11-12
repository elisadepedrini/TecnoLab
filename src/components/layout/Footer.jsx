import { Zap } from 'lucide-react'

export default function Footer() {

    return (
        <>
            <div className="container-fluid row pt-5">

                {/* Prima colonna */}
                <div className="container col-4 d-flex flex-column">
                    <h3 className="headline-sm c-text">TECNOLAB</h3>
                    <p className="body-sm c-text-p">Ingegneria elettrotecnica d'avanguardia, domotica KNX integrata, impianti industriali certificati e transizione fotovoltaica avanzata. Precisione ed eccellenza energetica 2026.</p>
                    <div className="container-fluid d-flex flex-wrap gap-2 w-30 c-text-p">
                        <span className="badge body-sm bg-badge2">DM 37/08 LETT. A, B, C</span>
                        <span className="badge body-sm bg-badge2">ISO 9001:2015</span>
                        <span className="badge body-sm c-volt bg-badge2">ALTA TENSIONE CEI 11-27</span>
                    </div>
                </div>


                {/* Seconda colonna */}
                <div className="container col-2 d-flex flex-column">
                    <h4 className="headline-xs c-text pb-2">NAVIGAZIONE</h4>
                    <ul className="list-unstyled c-text-p body-sm lh-lg">
                        <li className="">Servizi industriali</li>
                        <li className="">Smart Automation</li>
                        <li className="">Fotovoltaico & BESS</li>
                        <li className="">Profilo Aziendale</li>
                        <li className="">Contatti & Sedi</li>
                    </ul>
                </div>


                {/* Terza colonna */}
                <div className="container col-3 d-flex flex-column">
                    <h4 className="headline-xs c-text pb-2">EMERGENZE & HUB</h4>
                    <div className="card bg-carbon2">
                        <div className="card-body">
                            <h4 className="card-title body-sm w-4" style={{color: "#FFB693"}}>CENTRALE OPERATIVA H24</h4>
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