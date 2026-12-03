import { useEffect, useRef, useState } from 'react'
import ChoiceTile from '../ui/ChoiceTile'
import CheckOption from '../ui/CheckOption'
import RangeSlider from '../ui/RangeSlider'
import Button from '../ui/Button'
import StickyBar from '../ui/StickyBar'
import { types, extras, DETRAZIONE } from '../../data/simulator'

const formatNumber = (value, decimals = 0) =>
    new Intl.NumberFormat('it-IT', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: 'always',
    }).format(value);

export default function Simulator() {
    const [typeId, setTypeId] = useState('residenziale');
    const [area, setArea] = useState(175);
    const [selectedExtras, setSelectedExtras] = useState(extras.map(extra => extra.id));
    const [showPriceBar, setShowPriceBar] = useState(false);
    const configRef = useRef(null);
    const estimateRef = useRef(null);

    // Barra del prezzo su telefono: visibile mentre si usano le opzioni (pannello nella parte alta dello schermo)
    // e il riquadro della stima è fuori schermo
    useEffect(() => {
        let configActive = false;
        let estimateOnScreen = false;
        const update = () => setShowPriceBar(configActive && !estimateOnScreen);

        const configObserver = new IntersectionObserver(([entry]) => {
            configActive = entry.isIntersecting;
            update();
        }, { rootMargin: '0px 0px -45% 0px' });
        const estimateObserver = new IntersectionObserver(([entry]) => {
            estimateOnScreen = entry.isIntersecting;
            update();
        }, { threshold: 0.25 });

        configObserver.observe(configRef.current);
        estimateObserver.observe(estimateRef.current);

        return () => {
            configObserver.disconnect();
            estimateObserver.disconnect();
        };
    }, []);

    const type = types.find(t => t.id === typeId);
    const extrasTotal = extras
        .filter(extra => selectedExtras.includes(extra.id))
        .reduce((sum, extra) => sum + extra.price, 0);

    const total = area * type.eurM2 + extrasTotal;
    const power = area * type.kwM2;
    const saving = area * type.savingM2;
    const payback = (total * (1 - DETRAZIONE)) / saving;

    const toggleExtra = (id, checked) => {
        setSelectedExtras(current =>
            checked ? [...current, id] : current.filter(extraId => extraId !== id)
        );
    };

    return (
        <section id="simulatore" className="bg-base px-3 px-lg-5 py-5">

            {/* Intestazione */}
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '44rem' }}>
                <p className="label label-sm c-volt mb-2">Simulatore elettrico istantaneo</p>
                <h2 className="headline-lg c-text">Calcola la Stima del Tuo Progetto Dinamico</h2>
                <p className="body-md c-text-p mb-0">
                    Seleziona la tipologia di opera e la metratura: ricevi istantaneamente l'inquadramento
                    di potenza, il risparmio energetico e l'ordine di grandezza economico.
                </p>
            </div>

            <div className="row g-4 align-items-start">

                {/* Configurazione */}
                <div className="col-12 col-lg-7">
                    <div ref={configRef} className="bg-carbon2 p-4" style={{ borderRadius: 'var(--radius-card)' }}>

                        <fieldset className="mb-4">
                            <legend className="label label-md c-text mb-3">1. Tipologia di intervento</legend>
                            <div className="row g-2">
                                {types.map(({ id, title, subtitle, icon: Icon, color }) => (
                                    <div className="col-6 col-md-3" key={id}>
                                        <ChoiceTile
                                            name="tipologia"
                                            value={id}
                                            icon={<Icon size={18} />}
                                            iconColor={color}
                                            title={title}
                                            subtitle={subtitle}
                                            selected={typeId === id}
                                            onSelect={setTypeId}
                                        />
                                    </div>
                                ))}
                            </div>
                        </fieldset>

                        <div className="mb-4">
                            <div className="d-flex justify-content-between align-items-baseline mb-3">
                                <label htmlFor="superficie" className="label label-md c-text">2. Superficie o taglia impianto</label>
                                <span className="headline-sm c-volt">{formatNumber(area)} m²</span>
                            </div>
                            <RangeSlider
                                id="superficie"
                                value={area}
                                onChange={setArea}
                                min={50}
                                mid={500}
                                max={1500}
                                valueText={`${area} metri quadri`}
                                marks={[
                                    { label: '50 m²', detail: '(Appartamento)' },
                                    { label: '500 m²', detail: '(Villa con parco)' },
                                    { label: '1500+ m²', detail: '(Polo industriale)' },
                                ]}
                            />
                        </div>

                        <fieldset>
                            <legend className="label label-md c-text mb-3">3. Dotazioni tecniche desiderate</legend>
                            <div className="row g-2">
                                {extras.map(extra => (
                                    <div className="col-12 col-md-6" key={extra.id}>
                                        <CheckOption
                                            label={extra.label}
                                            checked={selectedExtras.includes(extra.id)}
                                            onChange={(checked) => toggleExtra(extra.id, checked)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </fieldset>
                    </div>
                </div>

                {/* Stima */}
                <div className="col-12 col-lg-5">
                    <div id="stima" ref={estimateRef} className="metric-card bg-carbon2 p-4" aria-live="polite">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="label label-sm c-volt">Stima ingegneristica rapida</span>
                            <span className="body-xs c-muted">Rev. 2026.04</span>
                        </div>

                        <p className="label label-sm c-text-p mb-2">Range di investimento indicativo</p>
                        <p className="metric-value price-value c-text mb-1">
                            <span className="d-block">€</span>
                            {formatNumber(total)}
                        </p>
                        <p className="body-xs c-text-p text-end mb-4">*iva incl.</p>

                        <dl className="bg-badge2 body-sm px-3 py-3 mb-3" style={{ borderRadius: 'var(--radius)' }}>
                            <div className="estimate-row mb-2">
                                <dt className="c-text-p fw-normal">Potenza Impegnata Stimata:</dt>
                                <dd className="c-text mb-0" style={{ fontWeight: 600 }}>{formatNumber(power, 1)} kWp</dd>
                            </div>
                            <div className="estimate-row mb-2">
                                <dt className="c-text-p fw-normal">Risparmio Energetico Annuo:</dt>
                                <dd className="c-volt mb-0" style={{ fontWeight: 600 }}>ca. € {formatNumber(saving)} / anno</dd>
                            </div>
                            <div className="estimate-row">
                                <dt className="c-text-p fw-normal">Ammortamento Impianto:</dt>
                                <dd className="c-peach mb-0" style={{ fontWeight: 600 }}>{formatNumber(payback, 1)} Anni (con detrazioni)</dd>
                            </div>
                        </dl>

                        <p className="body-xs c-text-p mb-4" style={{ lineHeight: 1.5 }}>
                            *Il calcolo include componentistica Siemens, Schneider Electric o ABB, cablaggi privi
                            di alogeni e collaudo strumentale CEI.
                        </p>

                        <Button href="#contatti" className="w-100">BLOCCA QUESTO PREVENTIVO</Button>
                    </div>
                </div>
            </div>

            <StickyBar visible={showPriceBar} label="Stima rapida">
                <span className="d-flex flex-column">
                    <span className="label label-sm c-text-p">Stima indicativa</span>
                    <span className="headline-sm c-text">€ {formatNumber(total)}</span>
                </span>
                <Button href="#stima" size="sm">Vedi stima</Button>
            </StickyBar>
        </section>
    )
}
