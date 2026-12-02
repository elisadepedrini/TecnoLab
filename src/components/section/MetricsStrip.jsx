import MetricCounter from '../ui/MetricCounter'

const metrics = [
    {
        label: 'Opere elettriche',
        labelColor: 'var(--peach)',
        value: 3450,
        description: 'Impianti civili di pregio, smart home e cabine MT connesse in Italia.',
    },
    {
        label: 'Affidabilità rete',
        labelColor: 'var(--volt)',
        value: 99.8,
        decimals: 1,
        suffix: '%',
        suffixColor: 'var(--plasma)',
        description: 'Continuità di servizio misurata su oltre 120 impianti industriali critici.',
    },
    {
        label: 'Rapidità intervento',
        labelColor: 'var(--rose)',
        value: 15,
        suffix: 'min',
        suffixColor: 'var(--rose)',
        description: 'Presa in carico istantanea e dispatching delle unità mobili di soccorso.',
    },
    {
        label: 'Conformità legale',
        labelColor: 'var(--volt)',
        value: 100,
        suffix: '%',
        suffixColor: 'var(--volt)',
        description: 'Dichiarazioni di conformità telematiche DM 37/08 e collaudo CEI 64-8.',
    },
];

export default function MetricsStrip() {

    return (
        <section className="bg-base px-3 px-lg-5 py-5" aria-label="I nostri numeri">
            <div className="row g-4">
                {metrics.map(metric => (
                    <div className="col-12 col-md-6 col-lg-3" key={metric.label}>
                        <MetricCounter {...metric} />
                    </div>
                ))}
            </div>
        </section>
    )
}
