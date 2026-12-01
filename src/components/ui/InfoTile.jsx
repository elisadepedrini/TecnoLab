export default function InfoTile({ icon, label, value, aside }) {

    return (
        <div className="glass d-flex align-items-center gap-3 px-3 py-3">
            {icon && (
                <span
                    className="d-inline-flex align-items-center justify-content-center bg-badge2 c-volt flex-shrink-0"
                    style={{ width: 36, height: 36, borderRadius: 'var(--radius)' }}
                >
                    {icon}
                </span>
            )}

            <div className="d-flex flex-column flex-grow-1">
                <span className="label label-sm c-text">{label}</span>
                <span className="body-md c-text" style={{ fontWeight: 600 }}>{value}</span>
            </div>

            {aside}
        </div>
    )
}
