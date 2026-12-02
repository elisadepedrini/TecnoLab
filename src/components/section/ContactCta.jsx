import { useState } from 'react'
import { Lightbulb, MapPin, Mail } from 'lucide-react'
import FormField from '../ui/FormField'
import IconBox from '../ui/IconBox'
import Button from '../ui/Button'

const CONTACT_EMAIL = 'ingegneria@tecnolab.example';

const contacts = [
    { icon: MapPin, label: 'Sede centrale operativa', value: 'Via dell\'Elettrotecnica 42, 20138 Milano' },
    { icon: Mail, label: 'Ufficio tecnico & gare', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

const emptyForm = { nome: '', telefono: '', email: '', data: '', descrizione: '' };

function validate(form) {
    const errors = {};
    if (!form.nome.trim()) errors.nome = 'Inserisci nome e cognome.';
    if (!form.telefono.trim()) errors.telefono = 'Inserisci un numero di telefono.';
    else if (!/^[+\d][\d\s]{5,}$/.test(form.telefono.trim())) errors.telefono = 'Numero non valido.';
    if (!form.email.trim()) errors.email = 'Inserisci un indirizzo email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Indirizzo email non valido.';
    return errors;
}

function buildMailto(form) {
    const data = form.data
        ? new Date(form.data).toLocaleDateString('it-IT')
        : 'da concordare';
    const body = [
        `Nome e cognome: ${form.nome}`,
        `Telefono: ${form.telefono}`,
        `Email: ${form.email}`,
        `Data desiderata sopralluogo: ${data}`,
        '',
        'Descrizione impianto o esigenza tecnica:',
        form.descrizione || '-',
    ].join('\n');

    return `mailto:${CONTACT_EMAIL}`
        + `?subject=${encodeURIComponent(`Richiesta sopralluogo elettrico - ${form.nome}`)}`
        + `&body=${encodeURIComponent(body)}`;
}

export default function ContactCta() {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [opened, setOpened] = useState(false);

    const update = (field) => (e) => {
        setForm(current => ({ ...current, [field]: e.target.value }));
        if (errors[field]) setErrors(current => ({ ...current, [field]: undefined }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate(form);
        setErrors(found);

        const firstError = Object.keys(found)[0];
        if (firstError) {
            document.getElementById(firstError)?.focus();
            return;
        }

        window.location.href = buildMailto(form);
        setOpened(true);
    };

    return (
        <section id="contatti" className="bg-base px-3 px-lg-5 py-5">
            <div
                className="row g-4 g-lg-5 mx-0 p-2 p-sm-3 p-lg-5"
                style={{
                    borderRadius: 'var(--radius-card)',
                    background: `
                        radial-gradient(ellipse 45% 70% at 0% 0%, rgba(63, 61, 33, 1), rgba(63, 61, 33, 0)),
                        radial-gradient(ellipse 35% 70% at 100% 100%, rgba(61, 42, 32, 1), rgba(61, 42, 32, 0)),
                        var(--carbon-1)`,
                }}
            >
                {/* Testo e contatti */}
                <div className="col-12 col-lg-6 d-flex flex-column">
                    <p className="d-flex align-items-center gap-2 label label-sm c-volt mb-3">
                        <Lightbulb size={14} aria-hidden="true" />
                        Consulenza & audit elettrico
                    </p>
                    <h2 className="headline-lg c-text mb-4">Pronto a Rivoluzionare la Potenza del Tuo Impianto?</h2>
                    <p className="body-md c-text-p mb-4">
                        Compila la scheda per essere ricontattato entro 4 ore dal nostro responsabile tecnico
                        di zona. Sopralluogo diagnostico strumentale senza impegno.
                    </p>

                    <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                        {contacts.map(({ icon: Icon, label, value, href }) => (
                            <li key={label} className="d-flex align-items-center gap-3">
                                <IconBox size={36}><Icon size={18} /></IconBox>
                                <span className="d-flex flex-column">
                                    <span className="label label-sm c-volt">{label}</span>
                                    {href
                                        ? <a href={href} className="body-sm c-text text-decoration-none text-break">{value}</a>
                                        : <span className="body-sm c-text">{value}</span>}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Modulo */}
                <div className="col-12 col-lg-6">
                    <div className="bg-carbon2 p-4" style={{ borderRadius: 'var(--radius-card)' }}>
                        <h3 className="headline-sm c-text mb-4">Richiesta Sopralluogo Elettrico</h3>

                        <form noValidate onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <FormField
                                    className="col-12 col-md-6"
                                    id="nome" label="Nome e cognome" required
                                    placeholder="Ing. Mario Rossi" autoComplete="name"
                                    value={form.nome} onChange={update('nome')} error={errors.nome}
                                />
                                <FormField
                                    className="col-12 col-md-6"
                                    id="telefono" label="Telefono diretto" type="tel" required
                                    placeholder="+39 333 000 0000" autoComplete="tel"
                                    value={form.telefono} onChange={update('telefono')} error={errors.telefono}
                                />
                                <FormField
                                    className="col-12 col-md-6"
                                    id="email" label="Email aziendale / privata" type="email" required
                                    placeholder="mario.rossi@azienda.it" autoComplete="email"
                                    value={form.email} onChange={update('email')} error={errors.email}
                                />
                                <FormField
                                    className="col-12 col-md-6"
                                    id="data" label="Data desiderata sopralluogo" type="date"
                                    value={form.data} onChange={update('data')}
                                />
                                <FormField
                                    className="col-12"
                                    as="textarea" rows={3}
                                    id="descrizione" label="Descrizione impianto o esigenza tecnica"
                                    placeholder="Es: Nuova villa 3 piani da cablare KNX + fotovoltaico 12 kWp con batterie..."
                                    value={form.descrizione} onChange={update('descrizione')}
                                />
                            </div>

                            <Button type="submit" className="w-100 mt-4">INVIA RICHIESTA E CONFERMA SLOT</Button>

                            <p className="body-xs c-text-p text-center mt-3 mb-0" aria-live="polite">
                                {opened
                                    ? 'Si è aperto il tuo programma di posta con la richiesta già compilata: premi Invia per completarla.'
                                    : 'Nessun anticipo richiesto. Dati trattati ai sensi del GDPR.'}
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
