import MetricCounter from '../ui/MetricCounter'
import { metrics } from '../../data/metrics'

export default function MetricsStrip() {

    return (
        <section className="bg-base px-3 px-lg-5 py-5" aria-label="I nostri numeri">
            <div className="row g-4 mobile-scroller" role="region" aria-label="Metriche, scorri per vederle tutte" tabIndex={0}>
                {metrics.map(metric => (
                    <div className="col-12 col-md-6 col-lg-3" key={metric.label}>
                        <MetricCounter {...metric} />
                    </div>
                ))}
            </div>
        </section>
    )
}
