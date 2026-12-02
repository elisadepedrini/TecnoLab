import { useState } from 'react'
import { Zap } from 'lucide-react'
import Tag from '../ui/Tag'

const NEWSLETTER_EMAIL = 'bollettino@tecnolab.example';

const certifications = [
    { label: 'DM 37/08 Lett. A, B, C' },
    { label: 'ISO 9001:2015' },
    { label: 'Alta tensione CEI 11-27', color: 'var(--volt)' },
];

const navigation = [
    { label: 'Servizi Industriali', href: '#industriale' },
    { label: 'Smart Automation', href: '#smart' },
    { label: 'Fotovoltaico & BESS', href: '#fotovoltaico' },
    { label: 'Profilo Aziendale', href: '#chi-siamo' },
    { label: 'Contatti & Sedi', href: '#contatti' },
];

const legal = ['Privacy Policy', 'Condizioni Generali', 'Certificati di Conformità'];

export default function Footer() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const subscribe = (e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setMessage('Inserisci un indirizzo email valido.');
            return;
        }
        window.location.href = `mailto:${NEWSLETTER_EMAIL}`
            + `?subject=${encodeURIComponent('Iscrizione al Bollettino Tecnico')}`
            + `&body=${encodeURIComponent(`Vorrei iscrivermi al Bollettino Tecnico con l'indirizzo: ${email.trim()}`)}`;
        setMessage('Si è aperto il tuo programma di posta: premi Invia per completare l\'iscrizione.');
    };

    return (
        <footer className="footer-main px-3 px-lg-5 pt-5">
            <div className="row g-4 g-lg-5 pb-5">

                {/* Marchio */}
                <div className="col-12 col-md-6 col-lg-4">
                    <p className="headline-sm c-text mb-3" style={{ fontWeight: 800 }}>TECNOLAB</p>
                    <p className="body-sm c-text-p mb-4">
                        Ingegneria elettrotecnica d'avanguardia, domotica KNX integrata, impianti industriali
                        certificati e transizione fotovoltaica avanzata. Precisione ed eccellenza energetica 2026.
                    </p>
                    <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
                        {certifications.map(cert => (
                            <li key={cert.label}>
                                <Tag color={cert.color}><span className="label label-sm">{cert.label}</span></Tag>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Navigazione */}
                <nav className="col-6 col-md-6 col-lg-2" aria-labelledby="footer-nav-title">
                    <h2 id="footer-nav-title" className="label label-md c-text mb-3">Navigazione</h2>
                    <ul className="list-unstyled d-flex flex-column gap-2 body-sm c-text-p mb-0">
                        {navigation.map(link => (
                            <li key={link.href}><a className="footer-link" href={link.href}>{link.label}</a></li>
                        ))}
                    </ul>
                </nav>

                {/* Emergenze */}
                <div className="col-12 col-md-6 col-lg-3">
                    <h2 className="label label-md c-text mb-3">Emergenze & Hub</h2>
                    <div className="bg-carbon1 p-3" style={{ borderRadius: 'var(--radius-card)' }}>
                        <p className="label label-sm c-peach mb-1">Centrale operativa H24</p>
                        <a href="tel:800920400" className="headline-sm c-text text-decoration-none d-block mb-1">800 920 400</a>
                        <p className="body-sm c-text-p mb-0">Intervento prioritario entro 45 min su tutta la rete industriale.</p>
                    </div>
                </div>

                {/* Bollettino */}
                <div className="col-12 col-md-6 col-lg-3">
                    <h2 className="label label-md c-text mb-3">Bollettino tecnico</h2>
                    <p className="body-sm c-text-p mb-3">
                        Aggiornamenti normativi, bandi transizione 5.0 e innovazioni di rete.
                    </p>

                    <form className="newsletter d-flex align-items-center" noValidate onSubmit={subscribe}>
                        <label htmlFor="newsletter-email" className="visually-hidden">Indirizzo email aziendale</label>
                        <input
                            id="newsletter-email"
                            type="email"
                            autoComplete="email"
                            className="flex-grow-1 bg-transparent body-sm border-0 c-text px-3 py-2"
                            style={{ minWidth: 0 }}
                            placeholder="Indirizzo email aziendale"
                            value={email}
                            onChange={(e) => { setEmail(e.target.value); setMessage(''); }}
                            aria-describedby="newsletter-note"
                        />
                        <button type="submit" className="btn border-0 c-volt" aria-label="Iscriviti al bollettino">
                            <Zap size={16} />
                        </button>
                    </form>
                    <p id="newsletter-note" className="body-xs c-muted mt-2 mb-0" style={{ letterSpacing: '0.05em', lineHeight: 1.5 }} aria-live="polite">
                        {message || 'Frequenza mensile. Nessun invio promozionale non richiesto.'}
                    </p>
                </div>
            </div>

            {/* Barra legale */}
            <div className="d-flex flex-column flex-md-row justify-content-between gap-3 py-4">
                <p className="body-xs c-text-p mb-0" style={{ letterSpacing: '0.05em', lineHeight: 1.5 }}>
                    © 2026 TecnoLab Elettrotecnica Dinamica S.r.l. - P.IVA 00000000000. Tutti i diritti riservati.
                </p>
                <ul className="list-unstyled d-flex flex-wrap gap-4 body-xs c-text-p mb-0" style={{ letterSpacing: '0.05em' }}>
                    {legal.map(item => (
                        <li key={item}><a className="footer-link" href="#">{item}</a></li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
