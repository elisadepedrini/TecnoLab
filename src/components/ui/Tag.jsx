export default function Tag({children, color = 'var(--text-muted)'}) {

    return (
        <>
        <span className="badge body-xs bg-badge2 px-2 py-1 rounded-1" style={{ color }}>
            {children}
        </span>
        </>
    )
}