export default function IconBox({ children, color = 'var(--volt)', size = 40, className = '' }) {

    return (
        <span
            className={`d-inline-flex align-items-center justify-content-center bg-badge2 flex-shrink-0 ${className}`}
            style={{ width: size, height: size, borderRadius: 'var(--radius)', color }}
            aria-hidden="true"
        >
            {children}
        </span>
    )
}
