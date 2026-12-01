export default function Stat({ value, label, color = 'var(--text)' }) {

    return (
        <div className="d-flex flex-column gap-1">
            <span className="headline-sm" style={{ color }}>{value}</span>
            <span className="label label-sm c-text-p">{label}</span>
        </div>
    )
}
