import { useEffect, useRef, useState } from 'react'

const DURATION = 1600;

// Senza animazione (movimento ridotto o browser senza IntersectionObserver) il numero è subito quello finale
const skipAnimation = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);

function format(value, decimals) {
    return new Intl.NumberFormat('it-IT', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: 'always',
    }).format(value);
}

export default function MetricCounter({
    value,
    decimals = 0,
    suffix,
    label,
    description,
    labelColor = 'var(--volt)',
    suffixColor = 'var(--volt)',
}) {
    const ref = useRef(null);
    const [current, setCurrent] = useState(() => (skipAnimation() ? value : 0));

    useEffect(() => {
        const node = ref.current;
        if (skipAnimation()) return;

        let frame;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();

            const start = performance.now();
            const tick = (now) => {
                const progress = Math.min(1, (now - start) / DURATION);
                const eased = 1 - Math.pow(1 - progress, 3);
                setCurrent(value * eased);
                if (progress < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.4 });

        observer.observe(node);

        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [value]);

    return (
        <div ref={ref} className="metric-card bg-carbon2 h-100 p-4">
            <span className="label label-sm" style={{ color: labelColor }}>{label}</span>

            <p className="metric-value c-text my-3">
                <span aria-hidden="true">
                    {format(current, decimals)}
                    {suffix && <span className="metric-suffix" style={{ color: suffixColor }}>{suffix}</span>}
                </span>
                <span className="visually-hidden">{format(value, decimals)} {suffix}</span>
            </p>

            <p className="body-md c-text-p mb-0">{description}</p>
        </div>
    )
}
