import Badge from "../ui/Badge";
import Button from "../ui/Button";

export default function Navbar() {

    return (
        <>
            <nav className="navbar navbar-expand-lg">
                <div className="container-fluid">
                    <div className="d-flex flex-column text-center ps-4">
                        <a className="navbar-brand headline-sm c-text" href="#home">TECNOLAB</a>
                        <a className="navbar-brand body-sm c-volt" href="#home">ELETTROTECNICA DINAMICA</a>
                    </div>
                    
                    <div className="collapse navbar-collapse align-items-center">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#servizi">SERVIZI</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#smart">IMPIANTI SMART</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#fotovoltaico">FOTOVOLTAICO</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#emergenze">EMERGENZE H24</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#chi-siamo">CHI SIAMO</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link c-text-p" href="#contatti">CONTATTI</a>
                            </li>
                        </ul>

                        <div className="d-flex align-items-center gap-3 pe-4">
                            <Badge 
                            children = '24/7 PRONTO INTERVENTO'
                            bg = 'violet'
                            color = 'var(--rose)'
                            dot
                            />

                            <Button href="#contatti">RICHIEDI PREVENTIVO</Button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}