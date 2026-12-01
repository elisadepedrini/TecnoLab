export default function ProgressBar({ value = 0, label = 'Avanzamento' }) {

    const percent = Math.min(100, Math.max(0, value));

    return (
        <div
            className="bg-badge2 rounded-pill overflow-hidden"
            style={{ height: 6 }}
            role="progressbar"
            aria-label={label}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <div className="bg-circuit h-100 rounded-pill" style={{ width: `${percent}%` }} />
        </div>
    )
}
