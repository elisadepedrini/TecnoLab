import { useRef } from 'react'
import { Menu } from 'lucide-react'
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { mainLinks as links } from "../../data/navigation";

export default function Navbar() {
    const togglerRef = useRef(null);
    const menuRef = useRef(null);

    // Su mobile: al tocco su un link il menu si richiude (Bootstrap non lo fa da solo).
    // Si scorre alla sezione solo a menu chiuso, altrimenti la navbar che si accorcia sposta la pagina.
    const closeMenuOnLink = (e) => {
        const link = e.target.closest('a');
        const menu = menuRef.current;
        if (!link || !menu?.classList.contains('show')) return;

        const hash = link.getAttribute('href');
        const target = hash?.startsWith('#') ? document.querySelector(hash) : null;
        if (target) {
            e.preventDefault();
            menu.addEventListener('hidden.bs.collapse', () => {
                target.scrollIntoView();
                history.pushState(null, '', hash);
            }, { once: true });
        }
        togglerRef.current?.click();
    };

    return (
        <nav className="navbar navbar-expand-xl nav-main px-4 py-3" aria-label="Navigazione principale">
            <div className="container-fluid px-0">

                {/* Marchio */}
                <a className="navbar-brand d-flex flex-column me-4" href="#home">
                    <span className="headline-sm c-text" style={{ fontWeight: 800 }}>TECNOLAB</span>
                    <span className="label label-sm c-volt">Elettrotecnica dinamica</span>
                </a>

                <button
                    ref={togglerRef}
                    className="navbar-toggler border-0 c-text"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu-principale"
                    aria-controls="menu-principale"
                    aria-expanded="false"
                    aria-label="Apri il menu"
                >
                    <Menu size={24} />
                </button>

                <div className="collapse navbar-collapse" id="menu-principale" ref={menuRef} onClick={closeMenuOnLink}>
                    <ul className="navbar-nav mx-auto gap-xxl-2 my-3 my-xl-0">
                        {links.map(link => (
                            <li className="nav-item" key={link.href}>
                                <a className="nav-link nav-main-link label label-lg text-nowrap" href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>

                    <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                        <span className="d-xl-none d-xxl-inline-flex">
                            <Badge bg="violet" color="var(--rose)" dot pulse>24/7 PRONTO INTERVENTO</Badge>
                        </span>
                        <Button href="#contatti" className="text-nowrap">RICHIEDI PREVENTIVO</Button>
                    </div>
                </div>
            </div>
        </nav>
    )
}
